import { Response } from 'express';

export const apiResponse = {
  success: (res: Response, data: any, statusCode = 200) => {
    return res.status(statusCode).json({ success: true, data });
  },
  error: (res: Response, message: string, statusCode = 500, details?: any) => {
    return res.status(statusCode).json({ success: false, error: message, details });
  },
  paginated: (res: Response, data: any[], total: number, page: number, limit: number) => {
    return res.status(200).json({
      success: true,
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1,
      },
    });
  },
};
