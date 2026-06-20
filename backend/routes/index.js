import express from 'express';
import authRoutes from './auth.js';
import taskRoutes from './tasks.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/tasks', protect, taskRoutes);

export default router;
