import api from './api';

export async function fetchHeroes() {
  const res = await api.get('/herois');
  return res.data;
}

export async function fetchHeroById(id) {
  const res = await api.get(`/herois/${id}`);
  return res.data;
}

export async function createHero(data) {
  const res = await api.post('/herois', data);
  return res.data;
}

export async function updateHero(id, data) {
  const res = await api.put(`/herois/${id}`, data);
  return res.data;
}

export async function deleteHero(id) {
  const res = await api.delete(`/herois/${id}`);
  return res.data;
}