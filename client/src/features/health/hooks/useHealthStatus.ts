import { useQuery } from '@tanstack/react-query';
import { healthApi } from '../api/healthApi';
import { useUIStore } from '../../../store/useUIStore';

export const HEALTH_QUERY_KEY = ['health', 'status'];

export const useHealthStatus = () => {
  const autoRefreshInterval = useUIStore((state) => state.autoRefreshInterval);

  return useQuery({
    queryKey: HEALTH_QUERY_KEY,
    queryFn: healthApi.getHealthStatus,
    refetchInterval: autoRefreshInterval > 0 ? autoRefreshInterval : false,
    staleTime: 2000,
    retry: 2,
  });
};
