import { Router } from 'express';
import { adminController } from '../controllers/adminController.js';
import { auth } from '../middlewares/auth.js';
import { requireAdmin } from '../middlewares/roles.js';
import { uploadCover } from '../utils/multer.js';

const router = Router();

router.post(
  '/tracks',
  auth,
  requireAdmin,
  uploadCover.single('cover'),
  adminController.addTrack
);

export default router;
