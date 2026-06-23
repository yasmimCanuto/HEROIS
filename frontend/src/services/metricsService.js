import api from './api';

export async function fetchMetrics() {
  const res = await api.get('/herois/metricas');
  return res.data;
}