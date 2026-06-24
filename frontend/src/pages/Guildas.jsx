import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import api from '../api/client';

export default function Guildas() {
  const { data: guildas = [], isLoading } = useQuery({
    queryKey: ['guildas'],
    queryFn: () => api.get('/guildas').then(r => r.data)
  });

  return (
    <div>
      <header className="mb-8">
        <h1 className="font-heading text-parchment text-2xl font-bold tracking-wide">Guildas</h1>
        <p className="text-ash text-sm mt-1">Conheça as guildas disponíveis para seus heróis.</p>
      </header>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[1,2,3].map(i => <div key={i} className="skeleton h-32 rounded-lg" />)}
        </div>
      ) : guildas.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-ash text-sm">Nenhuma guilda encontrada no sistema.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {guildas.map((g, i) => (
            <motion.div
              key={g.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="card glow-border p-5"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-storm flex items-center justify-center text-lg border border-ember/20 flex-shrink-0">
                  🏛
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading text-parchment font-semibold text-sm mb-1">{g.nome}</h3>
                  {g.descricao && (
                    <p className="text-ash text-xs leading-relaxed">{g.descricao}</p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}