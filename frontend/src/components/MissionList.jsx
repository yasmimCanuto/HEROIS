import { motion, AnimatePresence } from 'framer-motion';
import { STATUS_COLORS } from '../features/missions/constants';

export default function MissionList({ missions = [], onStatusChange }) {
  if (missions.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-slate-500">
        Nenhuma missão registrada para este herói.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {missions.map((m, i) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/40 p-4"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-slate-200">{m.descricao}</p>
              <p className="mt-1 text-xs text-amber-400">💰 {m.recompensa_ouro} ouro</p>
            </div>
            <select
              value={m.status}
              onChange={(e) => onStatusChange(m.id, e.target.value)}
              className={`ml-4 rounded-full border px-3 py-1 text-xs font-semibold ${STATUS_COLORS[m.status]} cursor-pointer bg-transparent outline-none`}
            >
              <option value="Em andamento">Em andamento</option>
              <option value="Concluída">Concluída</option>
              <option value="Falhou">Falhou</option>
            </select>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}