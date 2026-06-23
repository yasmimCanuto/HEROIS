import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CLASS_COLORS, CLASS_ICONS } from '../features/heroes/constants';

export default function HeroCard({ hero, onDismiss }) {
  const navigate = useNavigate();

  return (
    <div className="group rounded-xl border border-slate-800/80 bg-slate-900/50 p-5 backdrop-blur transition hover:border-cyan-500/30 hover:bg-slate-900/80">
      <div className="flex items-center gap-4">
        <div className="relative">
          <img
            src={hero.avatar_url}
            alt={hero.nome}
            onError={(e) => { e.target.src = `https://api.dicebear.com/7.x/adventurer/svg?seed=${hero.nome}`; }}
            className="h-16 w-16 rounded-full border-2 border-slate-700 object-cover transition group-hover:border-cyan-500/50"
          />
          <span className="absolute -bottom-1 -right-1 text-lg">{CLASS_ICONS[hero.classe]}</span>
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-base font-bold tracking-wide text-slate-100">
            {hero.nome}
          </h3>
          <span className={`mt-1 inline-block rounded-full bg-gradient-to-r px-2.5 py-0.5 text-xs font-semibold ${CLASS_COLORS[hero.classe]} bg-clip-text text-transparent`}>
            {hero.classe}
          </span>
        </div>
      </div>

      <div className="mt-4">
        <div className="mb-1 flex items-center justify-between text-xs">
          <span className="text-slate-500">Poder</span>
          <span className="font-bold text-amber-400">{hero.poder}/100</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-amber-400"
            initial={{ width: 0 }}
            animate={{ width: `${hero.poder}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Guilda: <span className="text-slate-300">{hero.guilda_nome}</span>
      </p>

      <div className="mt-4 flex gap-2">
        <button
          onClick={() => navigate(`/heroi/${hero.id}`)}
          className="flex-1 rounded-lg bg-cyan-500/10 py-2 text-xs font-semibold text-cyan-400 transition hover:bg-cyan-500/20"
        >
          Ver Detalhes
        </button>
        <button
          onClick={() => onDismiss(hero.id)}
          className="rounded-lg bg-pink-500/10 px-3 py-2 text-xs font-semibold text-pink-400 transition hover:bg-pink-500/20"
        >
          Dispensar
        </button>
      </div>
    </div>
  );
}