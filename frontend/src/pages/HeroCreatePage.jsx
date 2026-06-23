import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useCreateHero } from '../hooks/useHeroes';
import { useGuilds } from '../hooks/useGuilds';
import HeroForm from '../components/HeroForm';
import LoadingSpinner from '../components/LoadingSpinner';

export default function HeroCreatePage() {
  const navigate = useNavigate();
  const createHero = useCreateHero();
  const { data: guilds = [], isLoading: guildsLoading } = useGuilds();

  const handleSubmit = (data) => {
    createHero.mutate(data, {
      onSuccess: () => navigate('/dashboard')
    });
  };

  if (guildsLoading) return <LoadingSpinner />;

  return (
    <div className="mx-auto max-w-xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="mb-2 font-display text-2xl font-bold tracking-wide text-slate-100">
          Recrutar Herói
        </h1>
        <p className="mb-8 text-sm text-slate-500">
          Preencha os dados para adicionar um novo herói à sua equipe
        </p>

        <div className="rounded-xl border border-slate-800/60 bg-slate-900/40 p-6">
          <HeroForm
            guilds={guilds}
            onSubmit={handleSubmit}
            isLoading={createHero.isPending}
          />
        </div>
      </motion.div>
    </div>
  );
}