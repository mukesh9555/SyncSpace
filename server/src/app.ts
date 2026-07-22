import express, { Application, Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import { env } from './core/config/env';
import { correlationIdMiddleware } from './core/middleware/correlationId';
import { requestLogger } from './core/middleware/requestLogger';
import { errorHandler } from './core/middleware/errorHandler';
import { NotFoundError } from './core/errors/ApiError';
import healthRouter from './modules/health/health.routes';
import authRouter from './modules/auth/auth.routes';

const app: Application = express();

// 1. Security Headers
app.use(helmet());

// 2. CORS Policy Configuration
app.use(
  cors({
    origin: env.CORS_ORIGIN,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-ID'],
    credentials: true,
  })
);

// 3. Body Parsing & Compression
app.use(compression());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// 4. Request Correlation ID & Logging
app.use(correlationIdMiddleware);
app.use(requestLogger);

// 5. Global Rate Limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      message: 'Too many requests from this IP, please try again after 15 minutes.',
      code: 'ERR_TOO_MANY_REQUESTS',
    },
  },
});
app.use('/api/', limiter);

// 6. API Domain Routes
app.use('/api/v1/health', healthRouter);
app.use('/api/v1/auth', authRouter);

// Root Health Route fallback for cloud health checks
app.get('/health', (_req: Request, res: Response) => {
  res.redirect('/api/v1/health');
});

// 7. 404 Route Handler
app.use((req: Request, _res: Response, next: NextFunction) => {
  next(new NotFoundError(`Route ${req.originalUrl} not found`));
});

// 8. Global Uncaught Error Middleware
app.use(errorHandler);

export default app;
