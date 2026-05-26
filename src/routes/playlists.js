import { Router } from 'express';
import { playlistController } from '../controllers/playlistController.js';
import { auth } from '../middlewares/auth.js';
import { uploadPlaylistCover } from '../utils/multer.js';

const router = Router();

router.get('/', auth, playlistController.list);
router.get('/:playlistId', auth, playlistController.getById);
router.post(
  '/',
  auth,
  uploadPlaylistCover.single('playlistCover'),
  playlistController.create
);
router.post('/:playlistId/tracks', auth, playlistController.addTrack);

export default router;
