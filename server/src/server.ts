import http from 'http';
import app from './app';
import { env } from './core/config/env';
import { logger } from './core/utils/logger';
import { dbManager } from './core/database/db';

const server = http.createServer(app);

async function startServer(): Promise<void> {
  try {
    // 1. Initialize MongoDB connection
    await dbManager.connect();

    // 2. Start listening on configured port
    server.listen(env.PORT, () => {
      logger.info(`🚀 SyncSpace Backend Server running in [${env.NODE_ENV}] mode on http://localhost:${env.PORT}`);
      logger.info(`🏥 Health Endpoint active at http://localhost:${env.PORT}/api/v1/health`);
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown startup error';
    logger.error(`❌ Failed to start backend server: ${message}`);
    process.exit(1);
  }
}

// Graceful Shutdown Logic
async function gracefulShutdown(signal: string): Promise<void> {
  logger.warn(`⚠️ Received ${signal}. Starting graceful shutdown...`);

  server.close(async () => {
    logger.info('HTTP server closed.');
    await dbManager.disconnect();
    logger.info('Graceful shutdown completed successfully. Exiting process.');
    process.exit(0);
  });

  // Force shutdown if connections do not close within 10 seconds
  setTimeout(() => {
    logger.error('Could not close connections in time, forcing shutdown');
    process.exit(1);
  }, 10000);
}

// Handle termination signals
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Catch unhandled promise rejections & exceptions
process.on('unhandledRejection', (reason: Error) => {
  logger.error(`Unhandled Rejection: ${reason.message}`, { stack: reason.stack });
});

process.on('uncaughtException', (error: Error) => {
  logger.error(`Uncaught Exception: ${error.message}`, { stack: error.stack });
  process.exit(1);
});

startServer();
