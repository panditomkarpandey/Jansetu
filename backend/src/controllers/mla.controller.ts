import { Request, Response } from 'express';
import { prisma } from '../config/database';
import { apiResponse } from '../utils/apiResponse';
import { logger } from '../utils/logger';

export const getMlas = async (req: Request, res: Response) => {
  try {
    const { state, constituency } = req.query;
    const where: any = {};
    if (state) where.state = state;
    if (constituency) where.constituency = { contains: constituency as string, mode: 'insensitive' };

    const mlas = await prisma.mLA.findMany({
      where,
      orderBy: { civicScore: 'desc' },
    });
    return apiResponse.success(res, mlas);
  } catch (err) {
    logger.error('getMlas error', err);
    return apiResponse.error(res, 'Failed to fetch MLAs');
  }
};

export const getMlaById = async (req: Request, res: Response) => {
  try {
    const mla = await prisma.mLA.findUnique({ where: { id: req.params.id } });
    if (!mla) return apiResponse.error(res, 'MLA not found', 404);

    // Get complaint stats for this constituency
    const stats = await prisma.complaint.groupBy({
      by: ['status'],
      where: { district: mla.constituency },
      _count: true,
    });

    return apiResponse.success(res, { ...mla, complaintStats: stats });
  } catch (err) {
    logger.error('getMlaById error', err);
    return apiResponse.error(res, 'Failed to fetch MLA');
  }
};

export const seedMlas = async (_req: Request, res: Response) => {
  try {
    const count = await prisma.mLA.count();
    if (count > 0) return apiResponse.success(res, { message: 'MLAs already seeded', count });

    await prisma.mLA.createMany({
      data: [
        { name: 'Rajesh Kumar Singh', constituency: 'Patna Sahib', party: 'BJP', state: 'Bihar', civicScore: 78, resolvedCount: 234, pendingCount: 45 },
        { name: 'Priya Sharma', constituency: 'Lakhimpur', party: 'SP', state: 'Uttar Pradesh', civicScore: 65, resolvedCount: 189, pendingCount: 78 },
        { name: 'Mohammed Iqbal', constituency: 'Dharavi', party: 'INC', state: 'Maharashtra', civicScore: 82, resolvedCount: 312, pendingCount: 23 },
        { name: 'Lakshmi Devi', constituency: 'Bangalore South', party: 'JD(S)', state: 'Karnataka', civicScore: 71, resolvedCount: 156, pendingCount: 34 },
        { name: 'Arjun Nair', constituency: 'Thiruvananthapuram', party: 'LDF', state: 'Kerala', civicScore: 88, resolvedCount: 445, pendingCount: 12 },
        { name: 'Sunita Yadav', constituency: 'Varanasi Cantt', party: 'BSP', state: 'Uttar Pradesh', civicScore: 59, resolvedCount: 98, pendingCount: 102 },
        { name: 'Deepak Patel', constituency: 'Surat East', party: 'BJP', state: 'Gujarat', civicScore: 75, resolvedCount: 267, pendingCount: 56 },
        { name: 'Meena Kumari', constituency: 'Ranchi', party: 'JMM', state: 'Jharkhand', civicScore: 67, resolvedCount: 143, pendingCount: 67 },
      ],
    });

    return apiResponse.success(res, { message: 'MLAs seeded successfully' });
  } catch (err) {
    logger.error('seedMlas error', err);
    return apiResponse.error(res, 'Failed to seed MLAs');
  }
};
