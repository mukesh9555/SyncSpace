import { Router } from 'express';
import { authController } from './auth.controller';
import { authenticate } from '../../core/middleware/auth.middleware';

// ─────────────────────────────────────────────────────────
// Auth Domain Routes
//
// Public Routes (no middleware):
//   POST /api/v1/auth/register  —  Create new account
//   POST /api/v1/auth/login     —  Authenticate user
//
// Protected Routes (requires valid Bearer JWT):
//   GET  /api/v1/auth/me        —  Return authenticated user profile
//   POST /api/v1/auth/logout    —  Stateless logout (client clears token)
// ─────────────────────────────────────────────────────────
const router = Router();

// ── Public ──
router.post('/register', authController.register);
router.post('/login', authController.login);

// ── Protected ──
router.get('/me', authenticate, authController.getMe);
router.post('/logout', authenticate, authController.logout);

export default router;
