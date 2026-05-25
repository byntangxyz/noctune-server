import { Router } from 'express';
import { adminController } from '../controllers/adminController.js';
import { auth } from '../middlewares/auth.js';
import { requireAdmin } from '../middlewares/roles.js';
import { uploadTrackAssets } from '../utils/multer.js';

const router = Router();

router.post(
  '/tracks',
  auth,
  requireAdmin,
  uploadTrackAssets.fields([
    { name: 'cover', maxCount: 1 },
    { name: 'audio', maxCount: 1 },
  ]),
  adminController.addTrack
);

export default router;
