import { Response } from 'express';

export interface IApiResponse<T = unknown> {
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

export class ApiResponse {
  public static success<T>(
    res: Response,
    data: T,
    statusCode = 200,
    requestId?: string
  ): Response {
    const responseBody: IApiResponse<T> = {
      success: true,
      data,
      error: null,
      meta: {
        timestamp: new Date().toISOString(),
        requestId: requestId || (res.req.headers['x-request-id'] as string),
      },
    };
    return res.status(statusCode).json(responseBody);
  }

  public static error(
    res: Response,
    message: string,
    statusCode = 500,
    details?: unknown,
    code?: string,
    requestId?: string
  ): Response {
    const responseBody: IApiResponse = {
      success: false,
      data: null,
      error: {
        message,
        code: code || `ERR_${statusCode}`,
        details: details || null,
      },
      meta: {
        timestamp: new Date().toISOString(),
        requestId: requestId || (res.req.headers['x-request-id'] as string),
      },
    };
    return res.status(statusCode).json(responseBody);
  }
}
