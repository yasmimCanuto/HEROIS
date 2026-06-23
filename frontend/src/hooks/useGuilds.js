import { useQuery } from '@tanstack/react-query';
import * as guildService from '../services/guildService';

export function useGuilds() {
  return useQuery({
    queryKey: ['guildas'],
    queryFn: guildService.fetchGuilds,
    staleTime: 1000 * 60 * 10
  });
}