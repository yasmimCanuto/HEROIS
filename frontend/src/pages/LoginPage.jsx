import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import * as authService from '../services/authService';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await authService.login({ email, senha });
      login(data.token, data.usuario);
      toast.success('Login realizado!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Erro ao fazer login');
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-slate-700/60 bg-slate-900/60 px-4 py-3 text-sm text-slate-200 placeholder-slate-500 outline-none transition focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30';

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-cyan-500/5 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-pink-500/5 blur-3xl" />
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
              PORTAL DE HERÓIS
            </span>
          </h1>
          <p className="mt-2 text-sm text-slate-500">Acesse sua conta de recrutador</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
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
              placeholder="••••••" className={inputClass} required
            />
          </div>
          <button
            type="submit" disabled={loading}
            className="w-full rounded-lg bg-gradient-to-r from-cyan-500 to-cyan-600 py-3 font-semibold text-slate-950 transition hover:from-cyan-400 hover:to-cyan-500 disabled:opacity-50"
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Não tem conta?{' '}
          <Link to="/register" className="font-medium text-cyan-400 hover:text-cyan-300">
            Cadastre-se
          </Link>
        </p>
      </motion.div>
    </div>
  );
}