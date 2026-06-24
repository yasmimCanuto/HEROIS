import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api/client';
import toast from 'react-hot-toast';

const CLASSES = ['Guerreiro', 'Mago', 'Arqueiro', 'Ladino'];
const CLASS_COLORS = {
  Guerreiro: { bg: 'bg-blood/10', text: 'text-blood', border: 'border-blood/30' },
  Mago: { bg: 'bg-ember/10', text: 'text-ember', border: 'border-ember/30' },
  Arqueiro: { bg: 'bg-venom/10', text: 'text-venom', border: 'border-venom/30' },
  Ladino: { bg: 'bg-frost/10', text: 'text-frost', border: 'border-frost/30' },
};

function HeroCard({ hero, onDelete }) {
  const colors = CLASS_COLORS[hero.classe] || CLASS_COLORS.Guerreiro;
  return (
    <motion.div layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
      <div className="card glow-border p-5 group relative">
        <Link to={`/herois/${hero.id}`} className="block">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-storm flex items-center justify-center text-xl font-heading font-bold text-ember border border-ember/20 flex-shrink-0">
              {hero.nome[0].toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-heading text-parchment font-semibold text-sm mb-1 truncate group-hover:text-ember transition-colors">
                {hero.nome}
              </h3>
              <div className="flex items-center gap-2 mb-3">
                <span className={`text-[0.6rem] px-2 py-0.5 rounded-full font-medium ${colors.bg} ${colors.text} border ${colors.border}`}>
                  {hero.classe}
                </span>
                <span className="text-ash text-[0.6rem]">{hero.guilda_nome}</span>
              </div>
              <div className="power-bar">
                <div
                  className="power-fill bg-gradient-to-r from-ember-dim to-ember"
                  style={{ width: `${hero.poder}%` }}
                />
              </div>
              <div className="flex justify-between mt-1.5">
                <span className="text-ash text-[0.6rem]">Poder</span>
                <span className="text-ember text-[0.65rem] font-heading font-bold">{hero.poder}/100</span>
              </div>
            </div>
          </div>
        </Link>
        <button
          onClick={(e) => { e.preventDefault(); onDelete(hero.id); }}
          className="absolute top-3 right-3 w-7 h-7 rounded-full bg-blood/10 text-blood/60 hover:bg-blood/20 hover:text-blood flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-all"
          title="Dispensar herói"
        >
          ✕
        </button>
      </div>
    </motion.div>
  );
}

function CreateHeroModal({ onClose }) {
  const qc = useQueryClient();
  const { data: guildas = [] } = useQuery({
    queryKey: ['guildas'],
    queryFn: () => api.get('/guildas').then(r => r.data)
  });

  const [form, setForm] = useState({ nome: '', classe: '', poder: 50, avatar_url: '', guilda_id: '' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const create = useMutation({
    mutationFn: (data) => api.post('/herois', { ...data, poder: Number(data.poder), guilda_id: Number(data.guilda_id) }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['herois'] });
      qc.invalidateQueries({ queryKey: ['herois-metricas'] });
      qc.invalidateQueries({ queryKey: ['herois-recentes'] });
      toast.success('Herói recrutado!');
      onClose();
    },
    onError: (err) => toast.error(err.response?.data?.error || 'Erro ao criar herói')
  });

  function handleSubmit(e) {
    e.preventDefault();
    create.mutate(form);
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2 className="font-heading text-parchment text-lg font-bold mb-6">Recrutar Herói</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-ash text-[0.65rem] uppercase tracking-wider mb-1.5 font-heading">Nome</label>
            <input required value={form.nome} onChange={e => set('nome', e.target.value)}
              className="w-full bg-slate border border-storm rounded px-3 py-2.5 text-parchment text-sm" placeholder="Nome do herói" />
          </div>
          <div>
            <label className="block text-ash text-[0.65rem] uppercase tracking-wider mb-1.5 font-heading">Classe</label>
            <select required value={form.classe} onChange={e => set('classe', e.target.value)}
              className="w-full bg-slate border border-storm rounded px-3 py-2.5 text-parchment text-sm">
              <option value="">Selecione...</option>
              {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-ash text-[0.65rem] uppercase tracking-wider mb-1.5 font-heading">
              Poder: <span className="text-ember">{form.poder}</span>
            </label>
            <input type="range" min="0" max="100" value={form.poder} onChange={e => set('poder', e.target.value)}
              className="w-full accent-ember h-1.5" />
          </div>
          <div>
            <label className="block text-ash text-[0.65rem] uppercase tracking-wider mb-1.5 font-heading">Avatar (URL)</label>
            <input type="url" required value={form.avatar_url} onChange={e => set('avatar_url', e.target.value)}
              className="w-full bg-slate border border-storm rounded px-3 py-2.5 text-parchment text-sm" placeholder="https://..." />
          </div>
          <div>
            <label className="block text-ash text-[0.65rem] uppercase tracking-wider mb-1.5 font-heading">Guilda</label>
            <select required value={form.guilda_id} onChange={e => set('guilda_id', e.target.value)}
              className="w-full bg-slate border border-storm rounded px-3 py-2.5 text-parchment text-sm">
              <option value="">Selecione...</option>
              {guildas.map(g => <option key={g.id} value={g.id}>{g.nome}</option>)}
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 btn-outline py-2.5">Cancelar</button>
            <button type="submit" disabled={create.isPending} className="flex-1 btn-ember py-2.5">
              {create.isPending ? 'Recrutando...' : 'Recrutar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Herois() {
  const [showModal, setShowModal] = useState(false);
  const qc = useQueryClient();

  const { data: herois = [], isLoading } = useQuery({
    queryKey: ['herois'],
    queryFn: () => api.get('/herois').then(r => r.data)
  });

  const deleteHero = useMutation({
    mutationFn: (id) => api.delete(`/herois/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['herois'] });
      qc.invalidateQueries({ queryKey: ['herois-metricas'] });
      qc.invalidateQueries({ queryKey: ['herois-recentes'] });
      toast.success('Herói dispensado.');
    },
    onError: (err) => toast.error(err.response?.data?.error || 'Erro ao remover herói')
  });

  return (
    <div>
      <header className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading text-parchment text-2xl font-bold tracking-wide">Heróis</h1>
          <p className="text-ash text-sm mt-1">{herois.length} herói{herois.length !== 1 ? 's' : ''} recrutado{herois.length !== 1 ? 's' : ''}</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-ember">
          + Recrutar Herói
        </button>
      </header>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[1,2,3].map(i => <div key={i} className="skeleton h-36 rounded-lg" />)}
        </div>
      ) : herois.length === 0 ? (
        <div className="card p-16 text-center">
          <p className="text-6xl mb-4">⚔</p>
          <p className="text-ash text-sm mb-4">Nenhum herói no seu exército.</p>
          <button onClick={() => setShowModal(true)} className="btn-ember">Recrutar Primeiro Herói</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {herois.map(h => (
              <HeroCard key={h.id} hero={h} onDelete={(id) => deleteHero.mutate(id)} />
            ))}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {showModal && <CreateHeroModal onClose={() => setShowModal(false)} />}
      </AnimatePresence>
    </div>
  );
}