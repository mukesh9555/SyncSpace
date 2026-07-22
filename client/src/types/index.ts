export interface IApiEnvelope<T> {
  success: boolean;
  data: T | null;
  error: {
    message: string;
    code?: string;
    details?: unknown;
  } | null;
  meta: {
    timestamp: string;
    requestId?: string;
  };
}

export interface IDatabaseHealth {
  isConnected: boolean;
  readyState: string;
  host?: string;
  name?: string;
}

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
