import { Request, Response, NextFunction } from 'express';
import { admin } from '../config/firebase-admin';
import { prisma } from '../config/database';
import { apiResponse } from '../utils/apiResponse';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    firebaseUid: string;
    phone: string;
    role: string;
  };
}

export const authenticate = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    if (!token) {
      return apiResponse.error(res, 'No token provided', 401);
    }

    const decoded = await admin.auth().verifyIdToken(token);
    
    // Get or create user in our DB
    let user = await prisma.user.findUnique({
      where: { firebaseUid: decoded.uid },
      select: { id: true, firebaseUid: true, phone: true, role: true },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          firebaseUid: decoded.uid,
          phone: decoded.phone_number || '',
        },
        select: { id: true, firebaseUid: true, phone: true, role: true },
      });
    }

    req.user = user;
    next();
  } catch (err) {
    return apiResponse.error(res, 'Invalid or expired token', 401);
  }
};

export const requireAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (req.user?.role !== 'ADMIN') {
    return apiResponse.error(res, 'Admin access required', 403);
  }
  next();
};
