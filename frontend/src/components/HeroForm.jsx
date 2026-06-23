import { useState } from 'react';
import { HERO_CLASSES } from '../features/heroes/constants';

export default function HeroForm({ guilds = [], onSubmit, isLoading, initialData = null }) {
  const [nome, setNome] = useState(initialData?.nome || '');
  const [classe, setClasse] = useState(initialData?.classe || '');
  const [poder, setPoder] = useState(initialData?.poder ?? 50);
  const [avatarUrl, setAvatarUrl] = useState(initialData?.avatar_url || '');
  const [guildaId, setGuildaId] = useState(initialData?.guilda_id || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      nome,
      classe,
      poder: Number(poder),
      avatar_url: avatarUrl,
      guilda_id: Number(guildaId)
    });
  };

  const inputClass =
    'w-full rounded-lg border border-slate-700/60 bg-slate-900/60 px-4 py-3 text-sm text-slate-200 placeholder-slate-500 outline-none transition focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30';
  const labelClass = 'mb-1.5 block text-sm font-medium text-slate-300';

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className={labelClass}>Nome do Herói</label>
        <input
          type="text" value={nome} onChange={(e) => setNome(e.target.value)}
          placeholder="Ex: Arthas, o Valente" className={inputClass} required minLength={3}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Classe</label>
          <select value={classe} onChange={(e) => setClasse(e.target.value)} className={inputClass} required>
            <option value="">Selecione</option>
            {HERO_CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass}>Poder ({poder})</label>
          <input
            type="range" min="0" max="100" value={poder}
            onChange={(e) => setPoder(e.target.value)}
            className="mt-3 w-full accent-cyan-500"
          />
          <div className="flex justify-between text-xs text-slate-500">
            <span>0</span><span>100</span>
          </div>
        </div>
      </div>

      <div>
        <label className={labelClass}>Avatar URL</label>
        <input
          type="url" value={avatarUrl} onChange={(e) => setAvatarUrl(e.target.value)}
          placeholder="https://..." className={inputClass} required
        />
      </div>

      {!initialData && (
        <div>
          <label className={labelClass}>Guilda</label>
          <select value={guildaId} onChange={(e) => setGuildaId(e.target.value)} className={inputClass} required>
            <option value="">Selecione uma guilda</option>
            {guilds.map(g => <option key={g.id} value={g.id}>{g.nome} (Nível {g.nivel})</option>)}
          </select>
        </div>
      )}

      <button
        type="submit" disabled={isLoading}
        className="w-full rounded-lg bg-gradient-to-r from-cyan-500 to-cyan-600 py-3 font-semibold text-slate-950 transition hover:from-cyan-400 hover:to-cyan-500 disabled:opacity-50"
      >
        {isLoading ? 'Salvando...' : initialData ? 'Atualizar Herói' : 'Recrutar Herói'}
      </button>
    </form>
  );
}