import api from './api';

export async function fetchGuilds() {
  const res = await api.get('/guildas');
  return res.data;
}