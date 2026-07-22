import winston from 'winston';
import { env } from '../config/env';

const sensitiveKeys = ['password', 'token', 'authorization', 'secret', 'creditCard'];

const sanitizeFormat = winston.format((info) => {
  const result = { ...info };
  for (const key of Object.keys(result)) {
    if (sensitiveKeys.includes(key.toLowerCase())) {
      result[key] = '[REDACTED]';
    }
  }
  return result;
});

const customFormat = winston.format.printf(({ level, message, timestamp, requestId, ...meta }) => {
  const reqIdStr = requestId ? `[ReqID: ${requestId}]` : '';
  const metaStr = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : '';
  return `${timestamp} ${level.toUpperCase()} ${reqIdStr}: ${message}${metaStr}`;
});

export const logger = winston.createLogger({
  level: env.LOG_LEVEL,
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    sanitizeFormat(),
    env.NODE_ENV === 'production' ? winston.format.json() : customFormat
  ),
  transports: [
    new winston.transports.Console({
      format: env.NODE_ENV === 'production'
        ? winston.format.json()
        : winston.format.combine(
            winston.format.colorize(),
            winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
            customFormat
          ),
    }),
  ],
});
