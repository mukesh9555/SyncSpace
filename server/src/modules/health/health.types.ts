import { IDatabaseHealth } from '../../core/database/db';

export interface ISystemTelemetry {
  uptimeSeconds: number;
  memoryUsage: {
    rss: string;
    heapTotal: string;
    heapUsed: string;
    external: string;
  };
  nodeVersion: string;
  platform: string;
  cpuArchitecture: string;
}

export interface IHealthStatusResponse {
  status: 'HEALTHY' | 'DEGRADED' | 'UNHEALTHY';
  environment: string;
  telemetry: ISystemTelemetry;
  database: IDatabaseHealth;
  services: {
    api: boolean;
    database: boolean;
  };
}
