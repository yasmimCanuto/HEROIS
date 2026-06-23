import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { useUpdateProfile, useUpdatePassword } from '../hooks/useProfile';

export default function ProfilePage() {
  const { user } = useAuth();
  const updateProfile = useUpdateProfile();
  const updatePassword = useUpdatePassword();

  const [nome, setNome] = useState(user?.nome || '');
  const [email, setEmail] = useState(user?.email || '');
  const [senhaAtual, setSenhaAtual] = useState('');
  const [novaSenha, setNovaSenha] = useState('');

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    updateProfile.mutate({ nome, email });
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    updatePassword.mutate(
      { senha_atual: senhaAtual, nova_senha: novaSenha },
      { onSuccess: () => { setSenhaAtual(''); setNovaSenha(''); } }
    );
  };

  const inputClass =
    'w-full rounded-lg border border-slate-700/60 bg-slate-900/60 px-4 py-3 text-sm text-slate-200 placeholder-slate-500 outline-none transition focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30';
  const labelClass = 'mb-1.5 block text-sm font-medium text-slate-300';

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <h1 className="font-display text-2xl font-bold tracking-wide text-slate-100">
        Meu Perfil
      </h1>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-slate-800/60 bg-slate-900/40 p-6"
      >
        <h2 className="mb-5 text-lg font-semibold text-slate-200">Informações Pessoais</h2>
        <form onSubmit={handleProfileSubmit} className="space-y-4">
          <div>
            <label className={labelClass}>Nome</label>
            <input
              type="text" value={nome} onChange={(e) => setNome(e.target.value)}
              className={inputClass} required minLength={3}
            />
          </div>
          <div>
            <label className={labelClass}>Email</label>
            <input
              type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              className={inputClass} required
            />
          </div>
          <button
            type="submit" disabled={updateProfile.isPending}
            className="rounded-lg bg-gradient-to-r from-cyan-500 to-cyan-600 px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:from-cyan-400 hover:to-cyan-500 disabled:opacity-50"
          >
            {updateProfile.isPending ? 'Salvando...' : 'Salvar Alterações'}
          </button>
        </form>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-xl border border-slate-800/60 bg-slate-900/40 p-6"
      >
        <h2 className="mb-5 text-lg font-semibold text-slate-200">Alterar Senha</h2>
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <div>
            <label className={labelClass}>Senha Atual</label>
            <input
              type="password" value={senhaAtual} onChange={(e) => setSenhaAtual(e.target.value)}
              className={inputClass} required
            />
          </div>
          <div>
            <label className={labelClass}>Nova Senha</label>
            <input
              type="password" value={novaSenha} onChange={(e) => setNovaSenha(e.target.value)}
              className={inputClass} required minLength={6}
            />
          </div>
          <button
            type="submit" disabled={updatePassword.isPending}
            className="rounded-lg bg-amber-500/20 px-6 py-2.5 text-sm font-semibold text-amber-400 transition hover:bg-amber-500/30 disabled:opacity-50"
          >
            {updatePassword.isPending ? 'Alterando...' : 'Alterar Senha'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}