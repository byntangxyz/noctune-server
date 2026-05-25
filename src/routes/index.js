import { Router } from 'express';
import authRoutes from './auths.js';
import adminRoutes from './admins.js';
import trackRoutes from './tracks.js';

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
router.use('/tracks', trackRoutes);

export default router;
