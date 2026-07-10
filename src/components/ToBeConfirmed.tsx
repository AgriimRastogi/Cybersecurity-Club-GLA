import { motion } from 'framer-motion';

interface ToBeConfirmedProps {
  label?: string;
  className?: string;
}

export default function ToBeConfirmed({ label = "TO BE CONFIRMED", className = "" }: ToBeConfirmedProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`glass-card p-12 rounded-3xl border border-white/10 flex items-center justify-center relative overflow-hidden group ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]"></div>
      <div className="relative z-10 flex flex-col items-center gap-4">
        <div className="w-16 h-1 rounded-full bg-primary/30 mb-2"></div>
        <h4 className="text-2xl md:text-3xl font-black tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-text-muted to-white uppercase text-center">
          {label}
        </h4>
        <p className="text-sm font-mono text-primary/80 uppercase tracking-widest">
          Content Pending Sync
        </p>
      </div>
    </motion.div>
  );
}
