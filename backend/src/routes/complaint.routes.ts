import { Router } from 'express';
import {
  createComplaint,
  getComplaints,
  getComplaintById,
  getMyComplaints,
  voteComplaint,
  updateComplaintStatus,
  getComplaintStats,
} from '../controllers/complaint.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';
import { withLimit, withUserLimit, complaintLimiter, apiLimiter } from '../middleware/rateLimit.middleware';
import { sanitize } from '../middleware/sanitize.middleware';
import { upload } from '../middleware/upload.middleware';

const router = Router();

router.get('/', withLimit(apiLimiter), getComplaints);
router.get('/stats', getComplaintStats);
router.get('/my', authenticate, getMyComplaints);
router.get('/:id', getComplaintById);

router.post(
  '/',
  authenticate,
  withUserLimit(complaintLimiter),
  upload.array('photos', 3),
  sanitize,
  createComplaint
);

router.post('/:id/vote', authenticate, withLimit(apiLimiter), voteComplaint);
router.patch('/:id/status', authenticate, sanitize, updateComplaintStatus);

export default router;
