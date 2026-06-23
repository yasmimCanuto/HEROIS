import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import * as heroService from '../services/heroService';

export function useHeroes() {
  return useQuery({ queryKey: ['herois'], queryFn: heroService.fetchHeroes });
}

export function useHero(id) {
  return useQuery({
    queryKey: ['herois', id],
    queryFn: () => heroService.fetchHeroById(id),
    enabled: !!id
  });
}

export function useCreateHero() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: heroService.createHero,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['herois'] });
      qc.invalidateQueries({ queryKey: ['metricas'] });
      toast.success('Herói recrutado com sucesso!');
    },
    onError: (err) => {
      toast.error(err.response?.data?.error || 'Erro ao recrutar herói');
    }
  });
}

export function useUpdateHero() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => heroService.updateHero(id, data),
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: ['herois'] });
      qc.invalidateQueries({ queryKey: ['herois', String(variables.id)] });
      qc.invalidateQueries({ queryKey: ['metricas'] });
      toast.success('Herói atualizado!');
    },
    onError: (err) => {
      toast.error(err.response?.data?.error || 'Erro ao atualizar herói');
    }
  });
}

export function useDeleteHero() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: heroService.deleteHero,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['herois'] });
      qc.invalidateQueries({ queryKey: ['metricas'] });
      toast.success('Herói dispensado');
    },
    onError: (err) => {
      toast.error(err.response?.data?.error || 'Erro ao dispensar herói');
    }
  });
}