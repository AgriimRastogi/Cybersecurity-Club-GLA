import { motion } from 'framer-motion';
import ToBeConfirmed from '../components/ToBeConfirmed';

export default function Achievements() {
  const categories = ["Competitions", "Workshops", "Hackathons", "Milestones"];

  return (
    <section className="py-20 bg-surface-elevated/30 border-y border-white/5 relative min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm font-mono font-bold text-primary uppercase tracking-[0.3em] mb-4">
              Track Record
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold">
              Proven <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-white">Excellence.</span>
            </h3>
          </div>
          <div className="text-text-muted max-w-sm md:text-right font-light">
            We don't just talk about security. We prove our skills in the wild, against the best in the world.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category) => (
            <motion.div
              key={category}
              whileHover={{ y: -8 }}
              className="glass-card p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden min-h-[300px]"
            >
              <div className="flex justify-between items-start mb-6 z-10">
                <span className="text-xs font-mono font-semibold tracking-wider px-3 py-1 rounded-full border border-white/10 text-text-muted transition-colors">
                  {category}
                </span>
              </div>
              <ToBeConfirmed label="TO BE CONFIRMED" className="h-full mt-4" />
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
