import { Router } from 'express';
import { getMlas, getMlaById, seedMlas } from '../controllers/mla.controller';
import { withLimit, apiLimiter } from '../middleware/rateLimit.middleware';

const router = Router();

router.get('/', withLimit(apiLimiter), getMlas);
router.get('/seed', seedMlas);
router.get('/:id', getMlaById);

export default router;
