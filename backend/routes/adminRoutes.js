import express from 'express';
const router = express.Router();
import adminController from '../controllers/adminController.js';

// Define routes
router.get('/analytics', adminController.getAnalytics);
router.get('/users', adminController.getUsers);

export default router;
