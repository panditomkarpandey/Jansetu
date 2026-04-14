import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
import { apiResponse } from '../utils/apiResponse';

export const validate = (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return apiResponse.error(res, 'Validation failed', 400, result.error.flatten());
  }
  req.body = result.data;
  next();
};

export const validateQuery = (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
  const result = schema.safeParse(req.query);
  if (!result.success) {
    return apiResponse.error(res, 'Invalid query parameters', 400, result.error.flatten());
  }
  next();
};
