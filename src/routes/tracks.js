import { Router } from 'express';
import { trackController } from '../controllers/trackController.js';
import { auth } from '../middlewares/auth.js';

const router = Router();

router.get('/', trackController.list);
router.get('/liked', auth, trackController.listLiked);
router.post('/:trackId/like', auth, trackController.like);
router.delete('/:trackId/like', auth, trackController.unlike);

export default router;
