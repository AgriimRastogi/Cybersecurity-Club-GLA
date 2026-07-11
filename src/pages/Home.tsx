import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import ToBeConfirmed from '../components/ToBeConfirmed';

export default function Home() {
  return (
    <section className="relative min-h-[calc(100vh-6rem)] flex flex-col items-center justify-center pt-10 pb-40 overflow-hidden">
      {/* Intense Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full z-10 flex flex-col items-center justify-center text-center mt-12 mb-20">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl sm:text-7xl lg:text-9xl font-black tracking-tighter leading-[0.9] uppercase mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/30"
        >
          Protect <br className="hidden md:block" />
          <span className="text-primary bg-none bg-clip-border relative inline-block">
            The Club.
            <motion.span
              className="absolute bottom-2 left-0 w-full h-[8px] bg-primary/40 -z-10"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1, delay: 0.8, ease: "circOut" }}
            />
          </span>
          
        </motion.h1>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl sm:text-6xl lg:text-1xl font-black tracking-tighter leading-[0.9] uppercase mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/30"
        >
          Protect
          <span className="text-primary bg-none bg-clip-border relative inline-block">
            &nbsp;The World.
            <motion.span
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1, delay: 0.8, ease: "circOut" }}
            />
          </span>
          
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-lg sm:text-2xl text-text-muted max-w-2xl font-light leading-relaxed mb-12"
        >
          The premier collective of student hackers, researchers, and engineers. Defending networks and discovering vulnerabilities.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <Link to="/join" className="btn-primary px-10 py-5 rounded-none text-lg font-bold tracking-wider uppercase flex items-center gap-3 group skew-x-[-10deg]">
            <span className="skew-x-[10deg] flex items-center gap-2">
              Register Here
              <Terminal className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </motion.div>
      </div>

      {/* Replaced specific dummy stats with a placeholder bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 1 }}
        className="absolute bottom-0 w-full px-6 pb-6 hidden md:block z-0"
      >
        <div className="max-w-7xl mx-auto border-t border-white/10 pt-4 mt-12 flex justify-between">
          <ToBeConfirmed label="SYSTEM STATS PENDING" className="w-full !p-6 !rounded-xl" />
        </div>
      </motion.div>
    </section>
  );
}
