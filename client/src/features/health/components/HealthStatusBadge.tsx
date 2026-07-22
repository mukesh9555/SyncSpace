import React from 'react';
import { Badge } from '../../../components/ui/Badge';

interface Props {
  status?: 'HEALTHY' | 'DEGRADED' | 'UNHEALTHY';
  isError?: boolean;
}

export const HealthStatusBadge: React.FC<Props> = ({ status, isError }) => {
  if (isError || status === 'UNHEALTHY') {
    return <Badge variant="danger" dot>UNHEALTHY</Badge>;
  }

  if (status === 'DEGRADED') {
    return <Badge variant="warning" dot>DEGRADED</Badge>;
  }

  if (status === 'HEALTHY') {
    return <Badge variant="success" dot>SYSTEM ONLINE</Badge>;
  }

  return <Badge variant="neutral" dot>CONNECTING</Badge>;
};
