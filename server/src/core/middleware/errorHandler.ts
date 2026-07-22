import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../errors/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { logger } from '../utils/logger';
import { env } from '../config/env';

export const errorHandler = (
  err: Error | ApiError,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
): Response => {
  const requestId = req.headers['x-request-id'] as string;

  if (err instanceof ApiError) {
    if (!err.isOperational) {
      logger.error(`[Non-Operational ApiError]: ${err.message}`, {
        stack: err.stack,
        requestId,
      });
    } else {
      logger.warn(`[Operational ApiError]: ${err.message}`, {
        statusCode: err.statusCode,
        requestId,
      });
    }

    return ApiResponse.error(
      res,
      err.message,
      err.statusCode,
      err.errors || (env.NODE_ENV === 'development' ? { stack: err.stack } : undefined),
      `ERR_${err.statusCode}`,
      requestId
    );
  }

  // Handle unexpected unhandled errors
  logger.error(`[Unhandled Server Error]: ${err.message}`, {
    stack: err.stack,
    requestId,
    url: req.originalUrl,
    method: req.method,
  });

  return ApiResponse.error(
    res,
    env.NODE_ENV === 'production' ? 'An unexpected error occurred' : err.message,
    500,
    env.NODE_ENV === 'development' ? { stack: err.stack } : undefined,
    'ERR_INTERNAL_SERVER',
    requestId
  );
};
