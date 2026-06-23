import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';

export default function MainLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-cyan-400' : 'text-slate-400 hover:text-slate-200'
    }`;

  return (
    <div className="min-h-screen bg-slate-950">
      <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <NavLink to="/dashboard" className="font-display text-lg font-bold tracking-wider">
            <span className="bg-gradient-to-r from-cyan-400 via-amber-400 to-pink-400 bg-clip-text text-transparent">
              PORTAL DE HERÓIS
            </span>
          </NavLink>

          <div className="flex items-center gap-6">
            <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
            <NavLink to="/herois/novo" className={linkClass}>Recrutar</NavLink>
            <NavLink to="/perfil" className={linkClass}>Perfil</NavLink>
            <div className="h-5 w-px bg-slate-700" />
            <span className="text-sm text-slate-500">{user?.nome}</span>
            <button
              onClick={handleLogout}
              className="rounded-lg bg-pink-500/10 px-3 py-1.5 text-sm font-medium text-pink-400 transition hover:bg-pink-500/20"
            >
              Sair
            </button>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <Outlet />
        </motion.div>
      </main>
    </div>
  );
}