import { Router } from 'express';
import { trackController } from '../controllers/trackController.js';
import { uploadController } from '../controllers/uploadController.js';
import { auth } from '../middlewares/auth.js';
import { uploadTrackAssets } from '../utils/multer.js';

const router = Router();

router.get('/', trackController.list);
router.post('/by-ids', trackController.byIds);
router.get('/liked', auth, trackController.listLiked);
router.post(
  '/',
  auth,
  uploadTrackAssets.fields([
    { name: 'cover', maxCount: 1 },
    { name: 'audio', maxCount: 1 },
  ]),
  uploadController.uploadTrack
);
router.post('/:trackId/like', auth, trackController.like);
router.delete('/:trackId/like', auth, trackController.unlike);

export default router;
