import { z } from 'zod';

// ─────────────────────────────────────────────────────────
// Register Schema
//
// Validates POST /api/v1/auth/register request body.
// Password regex enforces at least one uppercase letter,
// one lowercase letter, one digit — basic strength check.
// ─────────────────────────────────────────────────────────
export const registerSchema = z.object({
  name: z
    .string({ required_error: 'Name is required' })
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name cannot exceed 50 characters'),

  email: z
    .string({ required_error: 'Email is required' })
    .email('Please provide a valid email address')
    .toLowerCase()
    .trim(),

  password: z
    .string({ required_error: 'Password is required' })
    .min(8, 'Password must be at least 8 characters')
    .max(100, 'Password cannot exceed 100 characters')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain at least one uppercase letter, one lowercase letter, and one number'
    ),
});

// ─────────────────────────────────────────────────────────
// Login Schema
//
// Validates POST /api/v1/auth/login request body.
// Intentionally less strict than register — we want to
// let the service layer handle wrong credentials gracefully.
// ─────────────────────────────────────────────────────────
export const loginSchema = z.object({
  email: z
    .string({ required_error: 'Email is required' })
    .email('Please provide a valid email address')
    .toLowerCase()
    .trim(),

  password: z
    .string({ required_error: 'Password is required' })
    .min(1, 'Password is required'),
});

// ─────────────────────────────────────────────────────────
// Inferred TypeScript Types from Zod Schemas
// (no duplication — schema is the single source of truth)
// ─────────────────────────────────────────────────────────
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
