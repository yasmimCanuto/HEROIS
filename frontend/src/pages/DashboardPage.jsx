import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { useHeroes, useDeleteHero } from '../hooks/useHeroes';
import { useMetrics } from '../hooks/useMetrics';
import MetricCard from '../components/MetricCard';
import HeroCard from '../components/HeroCard';
import SearchInput from '../components/SearchInput';
import SkeletonCard from '../components/SkeletonCard';
import EmptyState from '../components/EmptyState';

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07 } }
};
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 }
};

export default function DashboardPage() {
  const { user } = useAuth();
  const { data: heroes = [], isLoading: heroesLoading } = useHeroes();
  const { data: metrics, isLoading: metricsLoading } = useMetrics();
  const deleteHero = useDeleteHero();
  const [search, setSearch] = useState('');

  const filteredHeroes = useMemo(() => {
    if (!search.trim()) return heroes;
    const term = search.toLowerCase();
    return heroes.filter(h =>
      h.nome.toLowerCase().includes(term) ||
      h.classe.toLowerCase().includes(term) ||
      h.guilda_nome?.toLowerCase().includes(term)
    );
  }, [heroes, search]);

  const handleDismiss = (id) => {
    if (window.confirm('Tem certeza que deseja dispensar este herói?')) {
      deleteHero.mutate(id);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-wide text-slate-100">
            Bem-vindo, Recrutador <span className="text-cyan-400">{user?.nome}</span>
          </h1>
          <p className="mt-1 text-sm text-slate-500">Gerencie seus heróis e missões</p>
        </div>
        <Link
          to="/herois/novo"
          className="rounded-lg bg-gradient-to-r from-cyan-500 to-cyan-600 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:from-cyan-400 hover:to-cyan-500"
        >
          + Recrutar Herói
        </Link>
      </div>

      {/* Métricas */}
      {metricsLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[0, 1, 2].map(i => (
            <div key={i} className="animate-pulse h-32 rounded-xl bg-slate-900/60" />
          ))}
        </div>
      ) : metrics && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <MetricCard icon="⚔️" label="Total de Heróis" value={metrics.total_herois} color="cyan" delay={0} />
          <MetricCard icon="⚡" label="Média de Poder" value={metrics.media_poder} color="amber" delay={0.1} />
          <MetricCard
            icon="🏰" label="Guilda Mais Forte"
            value={metrics.guilda_mais_forte?.guilda_nome || 'Nenhuma'}
            color="pink" delay={0.2}
          />
        </div>
      )}

      {/* Busca */}
      <SearchInput value={search} onChange={setSearch} />

      {/* Lista de Heróis */}
      {heroesLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map(i => <SkeletonCard key={i} />)}
        </div>
      ) : filteredHeroes.length === 0 ? (
        <EmptyState
          title={search ? 'Nenhum herói encontrado' : 'Nenhum herói recrutado'}
          subtitle={search ? 'Tente outro termo de busca' : 'Comece recrutando seu primeiro herói'}
          action={
            !search && (
              <Link
                to="/herois/novo"
                className="rounded-lg bg-cyan-500/20 px-5 py-2.5 text-sm font-semibold text-cyan-400 transition hover:bg-cyan-500/30"
              >
                Recrutar Herói
              </Link>
            )
          }
        />
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredHeroes.map(hero => (
              <motion.div
                key={hero.id}
                variants={itemVariants}
                layout
                exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.25 } }}
              >
                <HeroCard hero={hero} onDismiss={handleDismiss} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}