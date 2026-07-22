import { Request, Response, NextFunction } from 'express';
import { healthService } from './health.service';
import { ApiResponse } from '../../core/utils/ApiResponse';

export class HealthController {
  public getHealth = (_req: Request, res: Response, next: NextFunction): void => {
    try {
      const healthData = healthService.getHealthStatus();
      ApiResponse.success(res, healthData, 200);
    } catch (error) {
      next(error);
    }
  };

  public getLiveness = (_req: Request, res: Response): void => {
    ApiResponse.success(res, { status: 'UP', timestamp: new Date().toISOString() });
  };

  public getReadiness = (_req: Request, res: Response): void => {
    const healthData = healthService.getHealthStatus();
    if (healthData.services.database) {
      ApiResponse.success(res, { status: 'READY', database: 'CONNECTED' });
    } else {
      ApiResponse.error(res, 'Database disconnected', 503, { database: 'DISCONNECTED' }, 'ERR_SERVICE_UNAVAILABLE');
    }
  };
}

export const healthController = new HealthController();
