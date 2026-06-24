import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import api from '../api/client';
import toast from 'react-hot-toast';

const STATUS_STYLE = {
  'Em andamento': { bg: 'bg-ember/10', text: 'text-ember', border: 'border-ember/30' },
  'Concluída': { bg: 'bg-venom/10', text: 'text-venom', border: 'border-venom/30' },
  'Falhou': { bg: 'bg-blood/10', text: 'text-blood', border: 'border-blood/30' },
};

export default function HeroiDetalhe() {
  const { id } = useParams();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [missionForm, setMissionForm] = useState({ descricao: '', recompensa_ouro: 10 });

  const { data: hero, isLoading: loadingHero } = useQuery({
    queryKey: ['heroi', id],
    queryFn: () => api.get(`/herois/${id}`).then(r => r.data)
  });

  const { data: missoes = [], isLoading: loadingMissoes } = useQuery({
    queryKey: ['missoes', id],
    queryFn: () => api.get(`/missoes/hero/${id}`).then(r => r.data)
  });

  const createMission = useMutation({
    mutationFn: (data) => api.post('/missoes', { ...data, recompensa_ouro: Number(data.recompensa_ouro), heroi_id: Number(id) }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['missoes', id] });
      toast.success('Missão criada!');
      setMissionForm({ descricao: '', recompensa_ouro: 10 });
      setShowForm(false);
    },
    onError: (err) => toast.error(err.response?.data?.error || 'Erro ao criar missão')
  });

  const updateStatus = useMutation({
    mutationFn: ({ missionId, status }) => api.put(`/missoes/${missionId}`, { status }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['missoes', id] });
      toast.success('Status atualizado!');
    },
    onError: (err) => toast.error(err.response?.data?.error || 'Erro ao atualizar status')
  });

  if (loadingHero) {
    return (
      <div className="space-y-4">
        <div className="skeleton h-8 w-48" />
        <div className="skeleton h-40" />
      </div>
    );
  }

  if (!hero) {
    return (
      <div className="card p-12 text-center">
        <p className="text-ash mb-4">Herói não encontrado.</p>
        <Link to="/herois" className="btn-ember">Voltar</Link>
      </div>
    );
  }

  return (
    <div>
      {/* Back */}
      <Link to="/herois" className="inline-flex items-center gap-1 text-ash text-xs hover:text-ember transition-colors mb-6">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Voltar para Heróis
      </Link>

      {/* Hero info */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card glow-border p-6 mb-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-xl bg-storm flex items-center justify-center text-2xl font-heading font-bold text-ember border border-ember/20 flex-shrink-0">
            {hero.nome[0].toUpperCase()}
          </div>
          <div className="flex-1">
            <h1 className="font-heading text-parchment text-xl font-bold">{hero.nome}</h1>
            <p className="text-ash text-sm mt-0.5">
              {hero.classe} · Guilda: <span className="text-ember-dim">{hero.guilda_nome}</span> · Recrutado por {hero.recrutador_nome}
            </p>
            <div className="mt-3 max-w-sm">
              <div className="flex justify-between mb-1">
                <span className="text-ash text-[0.65rem]">Poder</span>
                <span className="text-ember text-[0.7rem] font-heading font-bold">{hero.poder}/100</span>
              </div>
              <div className="power-bar">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${hero.poder}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="power-fill bg-gradient-to-r from-ember-dim to-ember"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Missions */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-heading text-parchment text-sm font-semibold tracking-wide uppercase">Missões</h2>
          <button onClick={() => setShowForm(!showForm)} className="btn-outline text-[0.65rem] py-1.5 px-3">
            {showForm ? 'Cancelar' : '+ Nova Missão'}
          </button>
        </div>

        {/* Create mission form */}
        {showForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mb-5 overflow-hidden">
            <form
              onSubmit={(e) => { e.preventDefault(); createMission.mutate(missionForm); }}
              className="bg-slate/30 rounded-lg p-4 space-y-3"
            >
              <div>
                <label className="block text-ash text-[0.6rem] uppercase tracking-wider mb-1 font-heading">Descrição</label>
                <input required minLength={5} value={missionForm.descricao} onChange={e => setMissionForm(f => ({...f, descricao: e.target.value}))}
                  className="w-full bg-slate border border-storm rounded px-3 py-2 text-parchment text-sm" placeholder="Descreva a missão..." />
              </div>
              <div>
                <label className="block text-ash text-[0.6rem] uppercase tracking-wider mb-1 font-heading">Recompensa (ouro)</label>
                <input type="number" required min={1} value={missionForm.recompensa_ouro} onChange={e => setMissionForm(f => ({...f, recompensa_ouro: e.target.value}))}
                  className="w-full bg-slate border border-storm rounded px-3 py-2 text-parchment text-sm" />
              </div>
              <button type="submit" disabled={createMission.isPending} className="btn-ember py-2 text-[0.7rem]">
                {createMission.isPending ? 'Criando...' : 'Criar Missão'}
              </button>
            </form>
          </motion.div>
        )}

        {/* Mission list */}
        {loadingMissoes ? (
          <div className="space-y-3">
            {[1,2,3].map(i => <div key={i} className="skeleton h-16" />)}
          </div>
        ) : missoes.length === 0 ? (
          <p className="text-ash text-sm text-center py-8">Nenhuma missão atribuída.</p>
        ) : (
          <div className="space-y-2">
            {missoes.map((m, i) => {
              const style = STATUS_STYLE[m.status] || STATUS_STYLE['Em andamento'];
              return (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center justify-between py-3 px-4 rounded-md bg-slate/20 hover:bg-slate/40 transition-colors"
                >
                  <div className="flex-1 min-w-0 mr-4">
                    <p className="text-parchment text-sm truncate">{m.descricao}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className={`text-[0.6rem] px-2 py-0.5 rounded-full ${style.bg} ${style.text} border ${style.border}`}>
                        {m.status}
                      </span>
                      <span className="text-ember-dim text-[0.6rem]">{m.recompensa_ouro} ouro</span>
                    </div>
                  </div>
                  <select
                    value={m.status}
                    onChange={(e) => updateStatus.mutate({ missionId: m.id, status: e.target.value })}
                    className="bg-storm border border-storm rounded px-2 py-1.5 text-parchment text-[0.7rem] cursor-pointer"
                  >
                    <option value="Em andamento">Em andamento</option>
                    <option value="Concluída">Concluída</option>
                    <option value="Falhou">Falhou</option>
                  </select>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}