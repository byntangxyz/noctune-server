import { Router } from 'express';
import { authController } from '../controllers/authController.js';
import { auth } from '../middlewares/auth.js';
import { uploadAvatar } from '../utils/multer.js';

const router = Router();

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/refresh', authController.refresh);
router.post('/logout', authController.logout);
router.get('/me', auth, authController.me);
router.put('/profile', auth, uploadAvatar.single('avatar'), authController.updateProfile);

export default router;
