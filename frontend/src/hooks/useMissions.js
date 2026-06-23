import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import * as missionService from '../services/missionService';

export function useMissions(heroId) {
  return useQuery({
    queryKey: ['missoes', heroId],
    queryFn: () => missionService.fetchMissionsByHero(heroId),
    enabled: !!heroId
  });
}

export function useCreateMission() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: missionService.createMission,
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: ['missoes', String(variables.heroi_id)] });
      toast.success('Missão criada!');
    },
    onError: (err) => {
      toast.error(err.response?.data?.error || 'Erro ao criar missão');
    }
  });
}

export function useUpdateMissionStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status, heroi_id }) =>
      missionService.updateMissionStatus(id, status).then(() => heroi_id),
    onSuccess: (heroi_id) => {
      qc.invalidateQueries({ queryKey: ['missoes', String(heroi_id)] });
      toast.success('Status atualizado!');
    },
    onError: (err) => {
      toast.error(err.response?.data?.error || 'Erro ao atualizar status');
    }
  });
}