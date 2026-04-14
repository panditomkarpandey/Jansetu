import { Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../config/database';
import { AuthRequest } from '../middleware/auth.middleware';
import { apiResponse } from '../utils/apiResponse';
import { categorizeComplaint } from '../services/ai.service';
import { uploadImage } from '../services/storage.service';
import { sendComplaintReceivedEmail, sendMlaThresholdEmail, sendComplaintUpdate } from '../services/email.service';
import { logger } from '../utils/logger';

const createComplaintSchema = z.object({
  title: z.string().min(5).max(200),
  description: z.string().min(10).max(2000),
  ward: z.string().min(1),
  district: z.string().min(1),
  state: z.string().min(1),
  email: z.string().email('Invalid email format'),
  lat: z.coerce.number().optional().or(z.literal('')),
  lng: z.coerce.number().optional().or(z.literal('')),
  address: z.string().max(500).optional(),
});

const updateStatusSchema = z.object({
  status: z.enum(['OPEN', 'IN_REVIEW', 'IN_PROGRESS', 'RESOLVED', 'REJECTED', 'ESCALATED']),
  message: z.string().min(1, 'Message required').max(500),
});

export const createComplaint = async (req: AuthRequest, res: Response) => {
  try {
    const data = createComplaintSchema.parse(req.body);
    const files = req.files as Express.Multer.File[] | undefined;

    // AI categorization
    let category: any = 'OTHER';
    let department = 'Municipal Corporation';
    let priority: any = 'MEDIUM';

    try {
      const aiResult = await categorizeComplaint(data.title, data.description);
      category = aiResult.category || 'OTHER';
      department = aiResult.department || 'Municipal Corporation';
      priority = aiResult.priority || 'MEDIUM';
    } catch (e) {
      logger.warn('AI categorization failed, using defaults', e);
    }

    // Upload photos
    const photoUrls: string[] = [];
    if (files && files.length > 0) {
      logger.info(`Uploading ${files.length} files`);
      for (const file of files) {
        try {
          logger.info(`Uploading file: ${file.originalname}, size: ${file.size}`);
          const url = await uploadImage(file.buffer, 'complaints');
          logger.info(`Upload successful: ${url}`);
          photoUrls.push(url);
        } catch (e: any) {
          logger.error(`Image upload failed for ${file.originalname}:`, e.message || e);
        }
      }
    } else {
      logger.info('No files provided in request');
    }

    const complaint = await prisma.complaint.create({
      data: {
        title: data.title,
        description: data.description,
        ward: data.ward,
        district: data.district,
        state: data.state,
        address: data.address,
        email: data.email,
        lat: data.lat || null,
        lng: data.lng || null,
        userId: req.user!.id,
        category,
        department,
        priority,
        photoUrls,
      },
      include: { user: { select: { name: true, phone: true, email: true } } },
    });

    // Award karma points
    await prisma.user.update({
      where: { id: req.user!.id },
      data: { karmaPoints: { increment: 10 } },
    });

    // Send confirmation email to complaint email (with fallback to user email)
    const emailToSend = complaint.email || complaint.user.email;
    const recipientName = complaint.user.name ?? 'User';
    
    if (emailToSend) {
      sendComplaintReceivedEmail({
        to: emailToSend,
        recipientName,
        complaintId: complaint.id,
        area: `${complaint.ward}, ${complaint.district}`,
        title: complaint.title,
      }).catch((err) => logger.error('Failed to send confirmation email:', err));
    }

    // Check complaint threshold (>10) and notify MLA if crossed
    const complaintCountInArea = await prisma.complaint.count({
      where: {
        ward: complaint.ward,
        district: complaint.district,
      },
    });

    // Send MLA notification only when threshold is first crossed (count === 11)
    if (complaintCountInArea === 11) {
      try {
        const mlas = await prisma.mLA.findMany({
          where: { state: complaint.state },
        });

        // Filter MLAs with email and notify them
        const mlaNotifications = mlas
          .filter((mla: any) => Boolean(mla.email))
          .map((mla: any) =>
            sendMlaThresholdEmail({
              to: mla.email,
              mlaName: mla.name ?? 'MLA',
              area: `${complaint.ward}, ${complaint.district}`,
              complaintCount: complaintCountInArea,
            }).catch((err) => logger.error(`Failed to send MLA notification to ${mla.email}:`, err))
          );

        await Promise.allSettled(mlaNotifications);
      } catch (err) {
        logger.error('Failed to process MLA notifications:', err);
      }
    }

    return apiResponse.success(res, complaint, 201);
  } catch (err: any) {
    if (err.name === 'ZodError') return apiResponse.error(res, 'Validation failed', 400, err.flatten());
    logger.error('createComplaint error', err);
    return apiResponse.error(res, 'Failed to create complaint');
  }
};

export const getComplaints = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = Math.min(parseInt(req.query.limit as string) || 20, 50);
    const skip = (page - 1) * limit;

    const where: any = {};
    if (req.query.district) where.district = req.query.district;
    if (req.query.ward) where.ward = req.query.ward;
    if (req.query.status) where.status = req.query.status;
    if (req.query.category) where.category = req.query.category;
    if (req.query.state) where.state = req.query.state;

    const [complaints, total] = await Promise.all([
      prisma.complaint.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          title: true,
          description: true,
          category: true,
          status: true,
          priority: true,
          ward: true,
          district: true,
          voteCount: true,
          createdAt: true,
          user: { select: { id: true, name: true } },
        },
      }),
      prisma.complaint.count({ where }),
    ]);

    return apiResponse.paginated(res, complaints, total, page, limit);
  } catch (err) {
    logger.error('getComplaints error', err);
    return apiResponse.error(res, 'Failed to fetch complaints');
  }
};

export const getComplaintById = async (req: Request, res: Response) => {
  try {
    const complaint = await prisma.complaint.findUnique({
      where: { id: req.params.id },
      select: {
        id: true,
        title: true,
        description: true,
        category: true,
        status: true,
        priority: true,
        ward: true,
        district: true,
        state: true,
        lat: true,
        lng: true,
        address: true,
        photoUrls: true,
        department: true,
        voteCount: true,
        resolvedAt: true,
        createdAt: true,
        updatedAt: true,
        userId: true,
        user: { select: { id: true, name: true, phone: true, email: true } },
        updates: { orderBy: { createdAt: 'asc' }, select: { id: true, message: true, updatedBy: true, createdAt: true } },
      },
    });
    if (!complaint) return apiResponse.error(res, 'Complaint not found', 404);
    return apiResponse.success(res, complaint);
  } catch (err) {
    logger.error('getComplaintById error', err);
    return apiResponse.error(res, 'Failed to fetch complaint');
  }
};

export const getMyComplaints = async (req: AuthRequest, res: Response) => {
  try {
    const complaints = await prisma.complaint.findMany({
      where: { userId: req.user!.id },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        title: true,
        description: true,
        category: true,
        status: true,
        priority: true,
        ward: true,
        district: true,
        voteCount: true,
        createdAt: true,
        updatedAt: true,
        updates: { orderBy: { createdAt: 'desc' }, take: 1, select: { message: true, createdAt: true } },
      },
    });
    return apiResponse.success(res, complaints);
  } catch (err) {
    logger.error('getMyComplaints error', err);
    return apiResponse.error(res, 'Failed to fetch complaints');
  }
};

export const voteComplaint = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    const existing = await prisma.complaintVote.findUnique({
      where: { complaintId_userId: { complaintId: id, userId } },
    });

    if (existing) {
      await prisma.complaintVote.delete({
        where: { complaintId_userId: { complaintId: id, userId } },
      });
      await prisma.complaint.update({ where: { id }, data: { voteCount: { decrement: 1 } } });
      return apiResponse.success(res, { voted: false, message: 'Vote removed' });
    }

    await prisma.complaintVote.create({ data: { complaintId: id, userId } });
    await prisma.complaint.update({ where: { id }, data: { voteCount: { increment: 1 } } });

    // Check if complaint should be escalated (50+ votes)
    const complaint = await prisma.complaint.findUnique({ where: { id }, select: { voteCount: true } });
    if (complaint && complaint.voteCount >= 50) {
      await prisma.complaint.update({ where: { id }, data: { status: 'ESCALATED', priority: 'CRITICAL' } });
    }

    return apiResponse.success(res, { voted: true, message: 'Vote recorded' });
  } catch (err) {
    logger.error('voteComplaint error', err);
    return apiResponse.error(res, 'Failed to vote');
  }
};

export const updateComplaintStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status, message } = updateStatusSchema.parse(req.body);

    logger.info(`Updating complaint ${id} status to ${status} by user ${req.user!.id}`);

    // Check if user is admin or staff
    const userRole = (req.user as any)?.role;
    const isAdmin = userRole === 'ADMIN' || userRole === 'STAFF';

    if (!isAdmin) {
      logger.warn(`User ${req.user!.id} (role: ${userRole}) not authorized to update complaint status`);
      return apiResponse.error(res, 'Only admins can update complaint status', 403);
    }

    // Check if complaint exists
    const existingComplaint = await prisma.complaint.findUnique({
      where: { id },
      select: { userId: true, title: true, email: true, user: { select: { email: true, name: true } } },
    });

    if (!existingComplaint) {
      logger.warn(`Complaint ${id} not found`);
      return apiResponse.error(res, 'Complaint not found', 404);
    }

    const complaint = await prisma.complaint.update({
      where: { id },
      data: {
        status,
        resolvedAt: status === 'RESOLVED' ? new Date() : undefined,
        updates: {
          create: {
            message,
            updatedBy: req.user!.id,
          },
        },
      },
      include: { user: { select: { email: true, name: true } } },
    });

    logger.info(`Complaint ${id} updated successfully to status ${status}`);

    // Send email notification to complaint email (primary) or user email (fallback)
    const emailToNotify = complaint.email || existingComplaint.user.email;
    const recipientName = existingComplaint.user.name || 'User';
    
    logger.info(`Sending status update email to: ${emailToNotify} (Complaint email: ${complaint.email || 'none'}, User email: ${existingComplaint.user.email || 'none'})`);
    
    if (emailToNotify) {
      sendComplaintUpdate(emailToNotify, recipientName, status, message).catch((e: Error) => {
        logger.warn(`Failed to send email notification for complaint ${id} to ${emailToNotify}`, e);
      });
    }

    // Award karma points to complaint creator if resolved
    if (status === 'RESOLVED') {
      await prisma.user.update({
        where: { id: existingComplaint.userId },
        data: { karmaPoints: { increment: 5 } },
      });
      logger.info(`Awarded 5 karma points to user ${existingComplaint.userId}`);
    }

    return apiResponse.success(res, {
      ...complaint,
      emailNotificationSent: { to: emailToNotify, from: complaint.email ? 'complaint_email' : 'user_email' }
    });
  } catch (err: any) {
    logger.error(`updateComplaintStatus error: ${err.message}`, err);
    if (err.name === 'ZodError') return apiResponse.error(res, 'Validation failed - missing or invalid status/message', 400, err.flatten());
    return apiResponse.error(res, `Failed to update complaint: ${err.message}`);
  }
};

export const getComplaintStats = async (req: Request, res: Response) => {
  try {
    const district = req.query.district as string;
    const where = district ? { district } : {};

    const [total, byStatus, byCategory, recent] = await Promise.all([
      prisma.complaint.count({ where }),
      prisma.complaint.groupBy({ by: ['status'], where, _count: true }),
      prisma.complaint.groupBy({ by: ['category'], where, _count: true, orderBy: { _count: { category: 'desc' } } }),
      prisma.complaint.findMany({
        where: { ...where, lat: { not: null }, lng: { not: null } },
        take: 200,
        select: { id: true, lat: true, lng: true, category: true, status: true, title: true },
      }),
    ]);

    return apiResponse.success(res, { total, byStatus, byCategory, mapPoints: recent });
  } catch (err) {
    logger.error('getComplaintStats error', err);
    return apiResponse.error(res, 'Failed to fetch stats');
  }
};
