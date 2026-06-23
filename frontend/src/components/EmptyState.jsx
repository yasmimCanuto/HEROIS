import { motion } from 'framer-motion';

export default function EmptyState({ title, subtitle, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 py-16"
    >
      <div className="mb-4 text-5xl opacity-30">⚔️</div>
      <p className="text-lg font-semibold text-slate-300">{title}</p>
      {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      {action && <div className="mt-6">{action}</div>}
    </motion.div>
  );
}