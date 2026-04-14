import { Router } from 'express';
import { getSchemes, matchSchemesForUser, getSchemeById, seedSchemes } from '../controllers/scheme.controller';
import { authenticate } from '../middleware/auth.middleware';
import { withLimit, aiLimiter, apiLimiter } from '../middleware/rateLimit.middleware';

const router = Router();

router.get('/', withLimit(apiLimiter), getSchemes);
router.get('/match', authenticate, withLimit(aiLimiter), matchSchemesForUser);
router.get('/seed', seedSchemes); // run once to seed
router.get('/:id', getSchemeById);

export default router;
