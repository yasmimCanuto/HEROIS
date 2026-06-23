import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import * as profileService from '../services/profileService';

export function useProfile() {
  return useQuery({
    queryKey: ['profile'],
    queryFn: profileService.getProfile
  });
}

export function useUpdateProfile() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: profileService.updateProfile,
    onSuccess: (data) => {
      qc.setQueryData(['profile'], data);
      toast.success('Perfil atualizado!');
    },
    onError: (err) => {
      toast.error(err.response?.data?.error || 'Erro ao atualizar perfil');
    }
  });
}

export function useUpdatePassword() {
  return useMutation({
    mutationFn: profileService.updatePassword,
    onSuccess: () => {
      toast.success('Senha atualizada!');
    },
    onError: (err) => {
      toast.error(err.response?.data?.error || 'Erro ao atualizar senha');
    }
  });
}