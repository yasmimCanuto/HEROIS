import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Register() {
  const { register } = useAuth();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await register(nome, email, senha);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Erro ao criar conta');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-abyss flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-1/3 w-[500px] h-[500px] rounded-full bg-venom/[0.03] blur-[120px]" />
        <div className="absolute bottom-1/3 left-1/3 w-[400px] h-[400px] rounded-full bg-ember/[0.03] blur-[100px]" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-10">
          <h1 className="font-display text-ember text-3xl tracking-wider mb-2">Portal de Heróis</h1>
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-ember to-transparent mx-auto mb-3" />
          <p className="font-heading text-ash text-xs tracking-[0.2em] uppercase">Crie sua conta</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-ash text-[0.7rem] uppercase tracking-wider mb-2 font-heading">Nome</label>
            <input
              type="text"
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full bg-slate border border-storm rounded px-4 py-3 text-parchment text-sm placeholder-ash/50 transition-all"
              placeholder="Seu nome de recrutador"
            />
          </div>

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
              minLength={6}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="w-full bg-slate border border-storm rounded px-4 py-3 text-parchment text-sm placeholder-ash/50 transition-all"
              placeholder="Mínimo 6 caracteres"
            />
          </div>

          <button type="submit" disabled={loading} className="w-full btn-ember py-3.5 text-sm mt-2">
            {loading ? 'Criando conta...' : 'Criar Conta'}
          </button>
        </form>

        <p className="text-center text-ash text-xs mt-6">
          Já tem conta?{' '}
          <Link to="/login" className="text-ember hover:text-ember-bright transition-colors">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  );
}