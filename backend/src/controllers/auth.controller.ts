import { Response } from 'express';
import { z } from 'zod';
import { prisma } from '../config/database';
import { AuthRequest } from '../middleware/auth.middleware';
import { apiResponse } from '../utils/apiResponse';
import { logger } from '../utils/logger';

const updateProfileSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  email: z.string().email().optional(),
  state: z.string().optional(),
  district: z.string().optional(),
  ward: z.string().optional(),
  pincode: z.string().length(6).optional(),
  age: z.number().min(1).max(120).optional(),
  income: z.string().optional(),
  occupation: z.string().optional(),
  caste: z.string().optional(),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']).optional(),
  lifeEvents: z.array(z.string()).optional(),
  language: z.enum(['en', 'hi', 'ta', 'bn']).optional(),
});

export const getMe = async (req: AuthRequest, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
      include: {
        _count: { select: { complaints: true, rtis: true } },
      },
    });
    if (!user) return apiResponse.error(res, 'User not found', 404);
    return apiResponse.success(res, user);
  } catch (err) {
    logger.error('getMe error', err);
    return apiResponse.error(res, 'Failed to fetch profile');
  }
};

export const updateProfile = async (req: AuthRequest, res: Response) => {
  try {
    const data = updateProfileSchema.parse(req.body);
    const user = await prisma.user.update({
      where: { id: req.user!.id },
      data,
    });
    return apiResponse.success(res, user);
  } catch (err: any) {
    if (err.name === 'ZodError') return apiResponse.error(res, 'Validation failed', 400, err.flatten());
    logger.error('updateProfile error', err);
    return apiResponse.error(res, 'Failed to update profile');
  }
};

export const getLeaderboard = async (_req: AuthRequest, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      where: { karmaPoints: { gt: 0 } },
      orderBy: { karmaPoints: 'desc' },
      take: 20,
      select: { id: true, name: true, district: true, karmaPoints: true, createdAt: true },
    });
    return apiResponse.success(res, users);
  } catch (err) {
    logger.error('getLeaderboard error', err);
    return apiResponse.error(res, 'Failed to fetch leaderboard');
  }
};
