import { Router } from 'express';
import { getMe, updateProfile, getLeaderboard } from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth.middleware';
import { withLimit, authLimiter } from '../middleware/rateLimit.middleware';
import { sanitize } from '../middleware/sanitize.middleware';

const router = Router();

router.get('/me', authenticate, getMe);
router.put('/profile', authenticate, sanitize, withLimit(authLimiter), updateProfile);
router.get('/leaderboard', getLeaderboard);

export default router;
