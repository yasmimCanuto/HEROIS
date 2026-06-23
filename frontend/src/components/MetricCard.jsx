import { motion } from 'framer-motion';

export default function MetricCard({ icon, label, value, color = 'cyan', delay = 0 }) {
  const colorMap = {
    cyan: 'from-cyan-500/20 to-cyan-500/5 border-cyan-500/20 text-cyan-400',
    amber: 'from-amber-500/20 to-amber-500/5 border-amber-500/20 text-amber-400',
    pink: 'from-pink-500/20 to-pink-500/5 border-pink-500/20 text-pink-400'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className={`rounded-xl border bg-gradient-to-br p-6 ${colorMap[color]}`}
    >
      <div className="mb-3 flex items-center gap-3">
        <span className="text-2xl">{icon}</span>
        <span className="text-sm text-slate-400">{label}</span>
      </div>
      <p className="font-display text-3xl font-bold text-slate-100">{value}</p>
    </motion.div>
  );
}