import { Request, Response, NextFunction } from 'express';
import { JsonWebTokenError, TokenExpiredError } from 'jsonwebtoken';
import { jwtService } from '../utils/jwt';
import { UnauthorizedError } from '../errors/ApiError';
import { logger } from '../utils/logger';

// ─────────────────────────────────────────────────────────
// authenticate Middleware
//
// Protects any Express route that requires a valid user session.
//
// Flow:
//  1. Read the Authorization header
//  2. Extract "Bearer <token>"
//  3. Verify token via JwtService
//  4. Attach decoded payload to req.user
//  5. Call next() to continue the middleware chain
//
// On any failure: throw UnauthorizedError which is caught
// downstream by the global errorHandler middleware.
// ─────────────────────────────────────────────────────────
export const authenticate = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  try {
    const authHeader = req.headers['authorization'];

    // Guard: No Authorization header present
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedError('Access denied. No token provided.');
    }

    // Extract raw token string after "Bearer "
    const token = authHeader.split(' ')[1];

    if (!token || token.trim() === '') {
      throw new UnauthorizedError('Access denied. Token is empty.');
    }

    // Verify and decode — throws on invalid or expired tokens
    const decoded = jwtService.verify(token);

    // Attach typed payload to the request for downstream controllers
    req.user = decoded;

    logger.debug(`Authenticated user: ${decoded.email} [${decoded.role}]`);

    next();
  } catch (error) {
    // Handle specific JWT errors with meaningful messages
    if (error instanceof TokenExpiredError) {
      return next(new UnauthorizedError('Session expired. Please log in again.'));
    }

    if (error instanceof JsonWebTokenError) {
      return next(new UnauthorizedError('Invalid token. Please log in again.'));
    }

    // Pass through ApiError and any other errors
    next(error);
  }
};

// ─────────────────────────────────────────────────────────
// authorizeRoles Middleware Factory
//
// Restricts access to routes by user role.
// Usage: router.delete('/admin', authenticate, authorizeRoles('admin'), handler)
// ─────────────────────────────────────────────────────────
export const authorizeRoles = (...roles: string[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(new UnauthorizedError('Not authenticated.'));
    }

    if (!roles.includes(req.user.role)) {
      return next(
        new UnauthorizedError(
          `Role '${req.user.role}' is not authorized to access this resource.`
        )
      );
    }

    next();
  };
};
