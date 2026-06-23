
import { useQuery } from '@tanstack/react-query';
import * as metricsService from '../services/metricsService';

export function useMetrics() {
  return useQuery({
    queryKey: ['metricas'],
    queryFn: metricsService.fetchMetrics
  });
}