import process from 'process';
import { dbManager } from '../../core/database/db';
import { env } from '../../core/config/env';
import { IHealthStatusResponse } from './health.types';

export class HealthService {
  private static formatBytes(bytes: number): string {
    return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  }

  public getHealthStatus(): IHealthStatusResponse {
    const memory = process.memoryUsage();
    const dbHealth = dbManager.getHealthStatus();

    const isHealthy = dbHealth.isConnected;
    const status = isHealthy ? 'HEALTHY' : 'DEGRADED';

    return {
      status,
      environment: env.NODE_ENV,
      telemetry: {
        uptimeSeconds: Math.floor(process.uptime()),
        memoryUsage: {
          rss: HealthService.formatBytes(memory.rss),
          heapTotal: HealthService.formatBytes(memory.heapTotal),
          heapUsed: HealthService.formatBytes(memory.heapUsed),
          external: HealthService.formatBytes(memory.external),
        },
        nodeVersion: process.version,
        platform: process.platform,
        cpuArchitecture: process.arch,
      },
      database: dbHealth,
      services: {
        api: true,
        database: dbHealth.isConnected,
      },
    };
  }
}

export const healthService = new HealthService();
