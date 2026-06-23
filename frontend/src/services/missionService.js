import api from './api';

export async function fetchMissionsByHero(heroId) {
  const res = await api.get(`/missoes/hero/${heroId}`);
  return res.data;
}

export async function createMission(data) {
  const res = await api.post('/missoes', data);
  return res.data;
}

export async function updateMissionStatus(id, status) {
  const res = await api.put(`/missoes/${id}`, { status });
  return res.data;
}