import { Router } from 'express';
import { albumController } from '../controllers/albumController.js';

const router = Router();

router.get('/', albumController.list);
router.get('/:albumId', albumController.getById);
router.get('/title/:albumTitle', albumController.getByName);

export default router;
