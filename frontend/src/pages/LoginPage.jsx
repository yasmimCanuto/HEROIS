import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, senha);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Erro ao fazer login');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-abyss flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] rounded-full bg-ember/[0.03] blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] rounded-full bg-frost/[0.03] blur-[100px]" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Brand */}
        <div className="text-center mb-10">
          <h1 className="font-display text-ember text-3xl tracking-wider mb-2">Portal de Heróis</h1>
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-ember to-transparent mx-auto mb-3" />
          <p className="font-heading text-ash text-xs tracking-[0.2em] uppercase">Entre na sua conta</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-ash text-[0.7rem] uppercase tracking-wider mb-2 font-heading">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate border border-storm rounded px-4 py-3 text-parchment text-sm placeholder-ash/50 transition-all"
              placeholder="heroi@exemplo.com"
            />
          </div>

          <div>
            <label className="block text-ash text-[0.7rem] uppercase tracking-wider mb-2 font-heading">Senha</label>
            <input
              type="password"
              required
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="w-full bg-slate border border-storm rounded px-4 py-3 text-parchment text-sm placeholder-ash/50 transition-all"
              placeholder="Sua senha secreta"
            />
          </div>

          <button type="submit" disabled={loading} className="w-full btn-ember py-3.5 text-sm mt-2">
            {loading ? 'Verificando...' : 'Entrar'}
          </button>
        </form>

        <p className="text-center text-ash text-xs mt-6">
          Não tem conta?{' '}
          <Link to="/registrar" className="text-ember hover:text-ember-bright transition-colors">
            Cadastre-se
          </Link>
        </p>
      </div>
    </div>
  );
}