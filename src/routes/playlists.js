import { Router } from 'express';
import { playlistController } from '../controllers/playlistController.js';
import { auth } from '../middlewares/auth.js';

const router = Router();

router.get('/', auth, playlistController.list);
router.post('/', auth, playlistController.create);
router.post('/:playlistId/tracks', auth, playlistController.addTrack);

export default router;
