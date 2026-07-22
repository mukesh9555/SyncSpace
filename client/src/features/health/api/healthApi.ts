import { apiClient } from '../../../core/config/axios';
import { IApiEnvelope, IHealthStatusResponse } from '../../../types';

export const healthApi = {
  getHealthStatus: async (): Promise<IHealthStatusResponse> => {
    const response = await apiClient.get<IApiEnvelope<IHealthStatusResponse>>('/health');
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error?.message || 'Failed to fetch health status');
    }
    return response.data.data;
  },

  getLiveness: async (): Promise<{ status: string }> => {
    const response = await apiClient.get<IApiEnvelope<{ status: string }>>('/health/liveness');
    return response.data.data!;
  },

  getReadiness: async (): Promise<{ status: string; database: string }> => {
    const response = await apiClient.get<IApiEnvelope<{ status: string; database: string }>>('/health/readiness');
    return response.data.data!;
  },
};
