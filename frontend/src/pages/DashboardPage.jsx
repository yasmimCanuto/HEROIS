import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import api from '../api/client';
import { motion } from 'framer-motion';

function StatCard({ label, value, icon, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="card glow-border p-5"
    >
      <div className="flex items-start justify-between mb-3">
        <p className="text-ash text-[0.65rem] uppercase tracking-wider font-heading">{label}</p>
        <span className="text-ember/40 text-xl">{icon}</span>
      </div>
      <p className="font-heading text-parchment text-2xl font-bold">{value}</p>
    </motion.div>
  );
}

export default function Dashboard() {
  const { data: metrics, isLoading } = useQuery({
    queryKey: ['herois-metricas'],
    queryFn: () => api.get('/herois/metricas').then(r => r.data)
  });

  const { data: herois = [] } = useQuery({
    queryKey: ['herois-recentes'],
    queryFn: () => api.get('/herois').then(r => r.data)
  });

  const recent = herois.slice(0, 5);

  return (
    <div>
      <header className="mb-8">
        <h1 className="font-heading text-parchment text-2xl font-bold tracking-wide">Painel de Controle</h1>
        <p className="text-ash text-sm mt-1">Visão geral dos seus heróis e operações.</p>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard
          label="Total de Heróis"
          value={isLoading ? '—' : metrics?.total_herois ?? 0}
          icon="⚔"
          delay={0}
        />
        <StatCard
          label="Poder Médio"
          value={isLoading ? '—' : metrics?.media_poder ?? 0}
          icon="✦"
          delay={0.08}
        />
        <StatCard
          label="Guilda Mais Forte"
          value={isLoading ? '—' : metrics?.guilda_mais_forte?.guilda_nome ?? 'Nenhuma'}
          icon="🏛"
          delay={0.16}
        />
      </div>

      {/* Recent heroes */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-heading text-parchment text-sm font-semibold tracking-wide uppercase">Heróis Recentes</h2>
          <Link to="/herois" className="text-ember text-xs hover:text-ember-bright transition-colors">
            Ver todos →
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-ash text-sm mb-3">Nenhum herói recrutado ainda.</p>
            <Link to="/herois" className="btn-ember inline-block">
              Recrutar Herói
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {recent.map((h, i) => (
              <motion.div
                key={h.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.06 }}
              >
                <Link
                  to={`/herois/${h.id}`}
                  className="flex items-center justify-between py-3 px-4 rounded-md bg-slate/30 hover:bg-slate/60 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-storm flex items-center justify-center text-ember font-heading text-xs font-bold border border-ember/20">
                      {h.nome[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="text-parchment text-sm font-medium group-hover:text-ember transition-colors">{h.nome}</p>
                      <p className="text-ash text-[0.65rem]">{h.classe} · {h.guilda_nome}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-ember font-heading text-sm font-bold">{h.poder}</span>
                    <span className="text-ash text-[0.6rem] block">poder</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}