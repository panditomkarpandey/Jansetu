import { Request, Response, NextFunction } from 'express';
import { Ratelimit } from '@upstash/ratelimit';
import { redis } from '../config/redis';
import { apiResponse } from '../utils/apiResponse';

export const apiLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(100, '1 m'),
  prefix: 'rl:api',
});

export const complaintLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.fixedWindow(50, '1 d'),
  prefix: 'rl:complaint',
});

export const authLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.fixedWindow(20, '1 h'),
  prefix: 'rl:auth',
});

export const aiLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(30, '1 m'),
  prefix: 'rl:ai',
});

export const withLimit = (limiter: Ratelimit) => async (req: Request, res: Response, next: NextFunction) => {
  const ip = (req.headers['x-forwarded-for'] as string)?.split(',')[0].trim() || req.ip || 'anon';
  const { success, remaining, limit, reset } = await limiter.limit(ip);

  res.setHeader('X-RateLimit-Limit', limit);
  res.setHeader('X-RateLimit-Remaining', remaining);
  res.setHeader('X-RateLimit-Reset', reset);

  if (!success) {
    return apiResponse.error(res, 'Too many requests. Please slow down.', 429);
  }
  next();
};

export const withUserLimit = (limiter: Ratelimit) => async (req: Request, res: Response, next: NextFunction) => {
  const authReq = req as any;
  const identifier = authReq.user?.id || (req.headers['x-forwarded-for'] as string)?.split(',')[0].trim() || req.ip || 'anon';
  const { success, remaining, limit, reset } = await limiter.limit(identifier);

  res.setHeader('X-RateLimit-Limit', limit);
  res.setHeader('X-RateLimit-Remaining', remaining);
  res.setHeader('X-RateLimit-Reset', reset);

  if (!success) {
    return apiResponse.error(res, 'Too many requests. Please slow down.', 429);
  }
  next();
};
