import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/client';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

export default function Perfil() {
  const { user, refreshUser } = useAuth();

  const [nome, setNome] = useState(user?.nome || '');
  const [email, setEmail] = useState(user?.email || '');
  const [savingProfile, setSavingProfile] = useState(false);

  const [senhaAtual, setSenhaAtual] = useState('');
  const [novaSenha, setNovaSenha] = useState('');
  const [savingPass, setSavingPass] = useState(false);

  async function handleProfileUpdate(e) {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await api.put('/profile', { nome, email });
      await refreshUser();
      toast.success('Perfil atualizado!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Erro ao atualizar perfil');
    } finally {
      setSavingProfile(false);
    }
  }

  async function handlePasswordUpdate(e) {
    e.preventDefault();
    setSavingPass(true);
    try {
      await api.put('/profile/senha', { senha_atual: senhaAtual, nova_senha: novaSenha });
      toast.success('Senha atualizada!');
      setSenhaAtual('');
      setNovaSenha('');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Erro ao atualizar senha');
    } finally {
      setSavingPass(false);
    }
  }

  return (
    <div>
      <header className="mb-8">
        <h1 className="font-heading text-parchment text-2xl font-bold tracking-wide">Perfil</h1>
        <p className="text-ash text-sm mt-1">Gerencie suas informações pessoais.</p>
      </header>

      <div className="max-w-xl space-y-6">
        {/* Profile card */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card glow-border p-6">
          <h2 className="font-heading text-parchment text-sm font-semibold tracking-wide uppercase mb-5">Informações</h2>
          <form onSubmit={handleProfileUpdate} className="space-y-4">
            <div>
              <label className="block text-ash text-[0.65rem] uppercase tracking-wider mb-1.5 font-heading">Nome</label>
              <input value={nome} onChange={e => setNome(e.target.value)} required
                className="w-full bg-slate border border-storm rounded px-3 py-2.5 text-parchment text-sm" />
            </div>
            <div>
              <label className="block text-ash text-[0.65rem] uppercase tracking-wider mb-1.5 font-heading">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                className="w-full bg-slate border border-storm rounded px-3 py-2.5 text-parchment text-sm" />
            </div>
            <div className="flex items-center gap-3 pt-1">
              <span className="text-ash text-[0.6rem]">Membro desde {user?.created_at ? new Date(user.created_at).toLocaleDateString('pt-BR') : '—'}</span>
            </div>
            <button type="submit" disabled={savingProfile} className="btn-ember py-2.5">
              {savingProfile ? 'Salvando...' : 'Salvar Alterações'}
            </button>
          </form>
        </motion.div>

        {/* Password card */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card glow-border p-6">
          <h2 className="font-heading text-parchment text-sm font-semibold tracking-wide uppercase mb-5">Alterar Senha</h2>
          <form onSubmit={handlePasswordUpdate} className="space-y-4">
            <div>
              <label className="block text-ash text-[0.65rem] uppercase tracking-wider mb-1.5 font-heading">Senha Atual</label>
              <input type="password" required value={senhaAtual} onChange={e => setSenhaAtual(e.target.value)}
                className="w-full bg-slate border border-storm rounded px-3 py-2.5 text-parchment text-sm" placeholder="••••••" />
            </div>
            <div>
              <label className="block text-ash text-[0.65rem] uppercase tracking-wider mb-1.5 font-heading">Nova Senha</label>
              <input type="password" required minLength={6} value={novaSenha} onChange={e => setNovaSenha(e.target.value)}
                className="w-full bg-slate border border-storm rounded px-3 py-2.5 text-parchment text-sm" placeholder="Mínimo 6 caracteres" />
            </div>
            <button type="submit" disabled={savingPass} className="btn-ember py-2.5">
              {savingPass ? 'Alterando...' : 'Alterar Senha'}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}