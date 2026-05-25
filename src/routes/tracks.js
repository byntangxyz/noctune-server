import { Router } from 'express';
import { trackController } from '../controllers/trackController.js';

const router = Router();

router.get('/', trackController.list);

export default router;
