import { Response } from 'express';
import { z } from 'zod';
import { prisma } from '../config/database';
import { AuthRequest } from '../middleware/auth.middleware';
import { apiResponse } from '../utils/apiResponse';
import { generateRTI } from '../services/ai.service';
import { generateRTIPdf } from '../services/pdf.service';
import { sendRTIConfirmation } from '../services/email.service';
import { logger } from '../utils/logger';

const createRTISchema = z.object({
  subject: z.string().min(5).max(200),
  department: z.string().min(3).max(200),
  state: z.string().min(2),
  details: z.string().min(20).max(2000),
});

export const generateRTIRequest = async (req: AuthRequest, res: Response) => {
  try {
    const { subject, department, state, details } = createRTISchema.parse(req.body);

    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
      select: { name: true, phone: true, email: true },
    });

    const draftText = await generateRTI(subject, department, state, details);

    const rti = await prisma.rTIRequest.create({
      data: {
        userId: req.user!.id,
        subject,
        department,
        state,
        draftText,
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      },
    });

    // Karma points
    await prisma.user.update({
      where: { id: req.user!.id },
      data: { karmaPoints: { increment: 15 } },
    });

    if (user?.email) {
      sendRTIConfirmation(user.email, subject, department).catch(() => {});
    }

    return apiResponse.success(res, { ...rti, userName: user?.name, userPhone: user?.phone }, 201);
  } catch (err: any) {
    if (err.name === 'ZodError') return apiResponse.error(res, 'Validation failed', 400, err.flatten());
    logger.error('generateRTIRequest error', err);
    return apiResponse.error(res, 'Failed to generate RTI');
  }
};

export const downloadRTIPdf = async (req: AuthRequest, res: Response) => {
  try {
    const rti = await prisma.rTIRequest.findUnique({
      where: { id: req.params.id },
      include: { user: { select: { name: true, phone: true } } },
    });

    if (!rti) return apiResponse.error(res, 'RTI not found', 404);
    if (rti.userId !== req.user!.id && req.user!.role !== 'ADMIN') {
      return apiResponse.error(res, 'Not authorized', 403);
    }

    const pdfBytes = await generateRTIPdf(
      rti.user.name || 'Citizen',
      rti.user.phone,
      rti.subject,
      rti.department,
      rti.state,
      rti.draftText
    );

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="RTI_${rti.id.slice(0, 8)}.pdf"`);
    res.send(Buffer.from(pdfBytes));
  } catch (err) {
    logger.error('downloadRTIPdf error', err);
    return apiResponse.error(res, 'Failed to generate PDF');
  }
};

export const getMyRTIs = async (req: AuthRequest, res: Response) => {
  try {
    const rtis = await prisma.rTIRequest.findMany({
      where: { userId: req.user!.id },
      orderBy: { createdAt: 'desc' },
    });
    return apiResponse.success(res, rtis);
  } catch (err) {
    logger.error('getMyRTIs error', err);
    return apiResponse.error(res, 'Failed to fetch RTIs');
  }
};

export const updateRTIStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { status } = req.body;
    const rti = await prisma.rTIRequest.update({
      where: { id: req.params.id },
      data: {
        status,
        filedAt: status === 'FILED' ? new Date() : undefined,
      },
    });
    return apiResponse.success(res, rti);
  } catch (err) {
    logger.error('updateRTIStatus error', err);
    return apiResponse.error(res, 'Failed to update RTI');
  }
};
