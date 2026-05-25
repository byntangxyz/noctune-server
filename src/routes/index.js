import { Router } from 'express';
import authRoutes from './auths.js';
import adminRoutes from './admins.js';

const router = Router();

router.get('/health', (req, res) => {
  res.json({
    success: true,
    data: {
      status: 'ok',
      time: new Date().toISOString(),
    },
  });
});

router.use('/auth', authRoutes);
router.use('/admin', adminRoutes);

export default router;
