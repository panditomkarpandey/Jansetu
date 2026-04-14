import { Request, Response } from 'express';
import { z } from 'zod';
import { handleChat } from '../services/chat.service';
import { apiResponse } from '../utils/apiResponse';
import { logger } from '../utils/logger';

const chatSchema = z.object({
  message: z.string().min(1).max(500),
});

export const chat = async (req: Request, res: Response) => {
  try {
    const { message } = chatSchema.parse(req.body);

    const reply = await handleChat(message);
    return apiResponse.success(res, { reply });
  } catch (err: any) {
    if (err.name === 'ZodError') return apiResponse.error(res, 'Invalid message', 400);
    logger.error('chat error', err);
    return apiResponse.error(res, 'Failed to process chat message');
  }
};
