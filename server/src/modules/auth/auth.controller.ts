import { Request, Response, NextFunction } from 'express';
import { authService } from './auth.service';
import { ApiResponse } from '../../core/utils/ApiResponse';
import { registerSchema, loginSchema } from './auth.validation';
import { ValidationError } from '../../core/errors/ApiError';

// ─────────────────────────────────────────────────────────
// AuthController
//
// Responsibilities (ONLY):
//  - Parse and validate HTTP request body using Zod
//  - Call the corresponding AuthService method
//  - Format the response using ApiResponse
//  - Forward errors to the global errorHandler via next()
//
// It does NOT contain business logic — that belongs in AuthService.
// ─────────────────────────────────────────────────────────
export class AuthController {

  // POST /api/v1/auth/register
  public register = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      // Validate request body against Zod schema
      const parsed = registerSchema.safeParse(req.body);
      if (!parsed.success) {
        const fieldErrors = parsed.error.flatten().fieldErrors;
        throw new ValidationError('Registration validation failed', fieldErrors);
      }

      const result = await authService.register(parsed.data);

      ApiResponse.success(res, result, 201);
    } catch (error) {
      next(error);
    }
  };

  // POST /api/v1/auth/login
  public login = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const parsed = loginSchema.safeParse(req.body);
      if (!parsed.success) {
        const fieldErrors = parsed.error.flatten().fieldErrors;
        throw new ValidationError('Login validation failed', fieldErrors);
      }

      const result = await authService.login(parsed.data);

      ApiResponse.success(res, result, 200);
    } catch (error) {
      next(error);
    }
  };

  // GET /api/v1/auth/me  (protected — requires authenticate middleware)
  public getMe = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      // req.user is guaranteed by authenticate middleware upstream
      const userId = req.user!.userId;
      const user = await authService.getMe(userId);

      ApiResponse.success(res, { user }, 200);
    } catch (error) {
      next(error);
    }
  };

  // POST /api/v1/auth/logout
  // Stateless JWT logout — client-side token deletion
  // Server-side token blacklisting will be Phase 3+ (Redis)
  public logout = (
    _req: Request,
    res: Response,
    _next: NextFunction
  ): void => {
    ApiResponse.success(res, { message: 'Logged out successfully.' }, 200);
  };
}

export const authController = new AuthController();
