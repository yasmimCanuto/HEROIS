import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import * as authService from '../services/authService';

export default function RegisterPage() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authService.register({ nome, email, senha });
      toast.success('Conta criada com sucesso!');
      navigate('/login');
    } catch (err) {
      const msg = err.response?.data?.errors
        ? err.response.data.errors.map(e => e.mensagem).join(', ')
        : err.response?.data?.error || 'Erro ao criar conta';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-slate-700/60 bg-slate-900/60 px-4 py-3 text-sm text-slate-200 placeholder-slate-500 outline-none transition focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30';

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-amber-500/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md rounded-2xl border border-slate-800/60 bg-slate-900/40 p-8 backdrop-blur-xl"
      >
        <div className="mb-8 text-center">
          <h1 className="font-display text-2xl font-bold tracking-wider">
            <span className="bg-gradient-to-r from-cyan-400 to-amber-400 bg-clip-text text-transparent">
              CRIAR CONTA
            </span>
          </h1>
          <p className="mt-2 text-sm text-slate-500">Torne-se um recrutador de heróis</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-300">Nome Completo</label>
            <input
              type="text" value={nome} onChange={(e) => setNome(e.target.value)}
              placeholder="Seu nome" className={inputClass} required minLength={3}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-300">Email</label>
            <input
              type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="recrutador@email.com" className={inputClass} required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-300">Senha</label>
            <input
              type="password" value={senha} onChange={(e) => setSenha(e.target.value)}
              placeholder="Mínimo 6 caracteres" className={inputClass} required minLength={6}
            />
          </div>
          <button
            type="submit" disabled={loading}
            className="w-full rounded-lg bg-gradient-to-r from-cyan-500 to-cyan-600 py-3 font-semibold text-slate-950 transition hover:from-cyan-400 hover:to-cyan-500 disabled:opacity-50"
          >
            {loading ? 'Criando conta...' : 'Criar Conta'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Já tem conta?{' '}
          <Link to="/login" className="font-medium text-cyan-400 hover:text-cyan-300">
            Entrar
          </Link>
        </p>
      </motion.div>
    </div>
  );
}