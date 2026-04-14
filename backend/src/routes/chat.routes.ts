import { Router } from 'express';
import { chat } from '../controllers/chat.controller';
import { withLimit, apiLimiter } from '../middleware/rateLimit.middleware';

const router = Router();

router.post('/chat', withLimit(apiLimiter), chat);

export default router;
