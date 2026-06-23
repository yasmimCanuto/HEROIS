import { useState } from 'react';
import { motion } from 'framer-motion';

export default function MissionForm({ onSubmit, isLoading }) {
  const [descricao, setDescricao] = useState('');
  const [recompensa, setRecompensa] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ descricao, recompensa_ouro: Number(recompensa) });
    setDescricao('');
    setRecompensa('');
  };

  const inputClass =
    'w-full rounded-lg border border-slate-700/60 bg-slate-900/60 px-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 outline-none transition focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30';

  return (
    <motion.form
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      onSubmit={handleSubmit}
      className="space-y-4 overflow-hidden rounded-xl border border-amber-500/20 bg-amber-500/5 p-5"
    >
      <h4 className="font-display text-sm font-bold tracking-wide text-amber-400">
        NOVA MISSÃO
      </h4>
      <div>
        <label className="mb-1 block text-xs text-slate-400">Descrição</label>
        <input
          type="text" value={descricao} onChange={(e) => setDescricao(e.target.value)}
          placeholder="Descreva a missão..." className={inputClass} required minLength={5}
        />
      </div>
      <div>
        <label className="mb-1 block text-xs text-slate-400">Recompensa (ouro)</label>
        <input
          type="number" value={recompensa} onChange={(e) => setRecompensa(e.target.value)}
          placeholder="100" min="1" className={inputClass} required
        />
      </div>
      <button
        type="submit" disabled={isLoading}
        className="rounded-lg bg-amber-500/20 px-5 py-2 text-sm font-semibold text-amber-400 transition hover:bg-amber-500/30 disabled:opacity-50"
      >
        {isLoading ? 'Criando...' : 'Criar Missão'}
      </button>
    </motion.form>
  );
}