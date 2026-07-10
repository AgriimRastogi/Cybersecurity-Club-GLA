import { motion } from 'framer-motion';
import logoSvg from '../assets/logo.svg';

export default function Loader() {
  return (
    <div className="flex items-center justify-center min-h-[50vh] w-full">
      <motion.div
        animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="flex flex-col items-center gap-4"
      >
        <img src={logoSvg} alt="Loading" className="w-12 h-auto" />
        <div className="text-primary font-mono text-xs tracking-[0.3em] uppercase">Initializing...</div>
      </motion.div>
    </div>
  );
}
