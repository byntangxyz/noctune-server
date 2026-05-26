import { Router } from 'express';
import { artistController } from '../controllers/artistController.js';

const router = Router();
router.get('/:artistName', artistController.getProfile);
router.get('/:artistName/tracks', artistController.getTracks);
export default router;
