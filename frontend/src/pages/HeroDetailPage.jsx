import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useHero, useUpdateHero, useDeleteHero } from '../hooks/useHeroes';
import { useMissions, useCreateMission, useUpdateMissionStatus } from '../hooks/useMissions';
import HeroForm from '../components/HeroForm';
import MissionForm from '../components/MissionForm';
import MissionList from '../components/MissionList';
import LoadingSpinner from '../components/LoadingSpinner';
import { CLASS_COLORS, CLASS_ICONS } from '../features/heroes/constants';

export default function HeroDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: hero, isLoading } = useHero(id);
  const updateHero = useUpdateHero();
  const deleteHero = useDeleteHero();
  const { data: missions = [] } = useMissions(id);
  const createMission = useCreateMission();
  const updateStatus = useUpdateMissionStatus();

  const [editing, setEditing] = useState(false);
  const [showMissionForm, setShowMissionForm] = useState(false);

  if (isLoading) return <LoadingSpinner />;
  if (!hero) return <p className="text-center text-slate-400">Herói não encontrado.</p>;

  const handleEdit = (data) => {
    updateHero.mutate(
      { id: hero.id, data },
      { onSuccess: () => setEditing(false) }
    );
  };

  const handleDelete = () => {
    if (window.confirm('Dispensar este herói permanentemente?')) {
      deleteHero.mutate(hero.id, {
        onSuccess: () => navigate('/dashboard')
      });
    }
  };

  const handleCreateMission = ({ descricao, recompensa_ouro }) => {
    createMission.mutate(
      { descricao, recompensa_ouro, heroi_id: hero.id },
      { onSuccess: () => setShowMissionForm(false) }
    );
  };

  const handleStatusChange = (missionId, status) => {
    updateStatus.mutate({ id: missionId, status, heroi_id: hero.id });
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-slate-800/60 bg-slate-900/40 p-6"
      >
        <div className="flex items-start gap-6">
          <img
            src={hero.avatar_url}
            alt={hero.nome}
            onError={(e) => { e.target.src = `https://api.dicebear.com/7.x/adventurer/svg?seed=${hero.nome}`; }}
            className="h-24 w-24 rounded-xl border-2 border-slate-700 object-cover"
          />
          <div className="flex-1">
            <h1 className="font-display text-2xl font-bold tracking-wide text-slate-100">
              {hero.nome}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <span className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r px-3 py-1 text-sm font-semibold ${CLASS_COLORS[hero.classe]} bg-clip-text text-transparent`}>
                {CLASS_ICONS[hero.classe]} {hero.classe}
              </span>
              <span className="text-sm text-slate-400">
                🏰 {hero.guilda_nome}
              </span>
            </div>
            <div className="mt-4">
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="text-slate-500">Poder</span>
                <span className="font-bold text-amber-400">{hero.poder}/100</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-amber-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${hero.poder}%` }}
                  transition={{ duration: 0.8 }}
                />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => setEditing(!editing)}
                className="rounded-lg bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-400 transition hover:bg-cyan-500/20"
              >
                {editing ? 'Cancelar' : 'Editar'}
              </button>
              <button
                onClick={handleDelete}
                className="rounded-lg bg-pink-500/10 px-4 py-2 text-sm font-semibold text-pink-400 transition hover:bg-pink-500/20"
              >
                Dispensar
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Edição */}
      <AnimatePresence>
        {editing && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="rounded-xl border border-cyan-500/20 bg-slate-900/40 p-6">
              <h2 className="mb-4 font-display text-lg font-bold tracking-wide text-cyan-400">
                EDITAR HERÓI
              </h2>
              <HeroForm
                initialData={hero}
                onSubmit={handleEdit}
                isLoading={updateHero.isPending}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Missões */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="rounded-xl border border-slate-800/60 bg-slate-900/40 p-6"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold tracking-wide text-slate-100">
            MISSÕES
          </h2>
          <button
            onClick={() => setShowMissionForm(!showMissionForm)}
            className="rounded-lg bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-400 transition hover:bg-amber-500/20"
          >
            {showMissionForm ? 'Cancelar' : '🚀 Enviar para Missão'}
          </button>
        </div>

        <AnimatePresence>
          {showMissionForm && (
            <div className="mb-6">
              <MissionForm
                onSubmit={handleCreateMission}
                isLoading={createMission.isPending}
              />
            </div>
          )}
        </AnimatePresence>

        <MissionList missions={missions} onStatusChange={handleStatusChange} />
      </motion.div>
    </div>
  );
}