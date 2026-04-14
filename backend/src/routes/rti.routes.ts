import { Router } from 'express';
import { generateRTIRequest, downloadRTIPdf, getMyRTIs, updateRTIStatus } from '../controllers/rti.controller';
import { authenticate } from '../middleware/auth.middleware';
import { withLimit, aiLimiter, apiLimiter } from '../middleware/rateLimit.middleware';
import { sanitize } from '../middleware/sanitize.middleware';

const router = Router();

router.get('/my', authenticate, getMyRTIs);
router.post('/', authenticate, withLimit(aiLimiter), sanitize, generateRTIRequest);
router.get('/:id/pdf', authenticate, downloadRTIPdf);
router.patch('/:id/status', authenticate, withLimit(apiLimiter), updateRTIStatus);

export default router;
