import { Response } from 'express';
import { prisma } from '../config/database';
import { AuthRequest } from '../middleware/auth.middleware';
import { apiResponse } from '../utils/apiResponse';
import { logger } from '../utils/logger';

export const getUserStats = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const [complaints, rtis, votes] = await Promise.all([
      prisma.complaint.groupBy({ by: ['status'], where: { userId }, _count: true }),
      prisma.rTIRequest.count({ where: { userId } }),
      prisma.complaintVote.count({ where: { userId } }),
    ]);

    const totalComplaints = complaints.reduce(
      (sum: number, c: { _count: number }) => sum + c._count,
      0
    );
    const resolvedComplaints =
      complaints.find((c: { status: string; _count: number }) => c.status === 'RESOLVED')?._count || 0;

    return apiResponse.success(res, {
      totalComplaints,
      resolvedComplaints,
      totalRTIs: rtis,
      totalVotes: votes,
      resolutionRate: totalComplaints > 0 ? Math.round((resolvedComplaints / totalComplaints) * 100) : 0,
    });
  } catch (err) {
    logger.error('getUserStats error', err);
    return apiResponse.error(res, 'Failed to fetch stats');
  }
};
