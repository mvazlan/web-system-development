import { Router } from 'express';
import { signup, login, profile } from '../controllers/authController.js';
import { requireAuth } from '../middlewares/authMiddleware.js';

const router = Router();
router.post('/signup', signup);
router.post('/login', login);
router.get('/profile', requireAuth, profile);

export default router;
