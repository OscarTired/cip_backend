import { Router } from 'express';
import { register, login, verifyEmail, getProfile } from '../controllers/authController';
import { registerValidation, loginValidation } from '../utils/validators';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.post('/register', registerValidation, register);
router.post('/login', loginValidation, login);
router.get('/verify-email', verifyEmail);
router.get('/profile', authMiddleware, getProfile);

export default router;
