import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';

export default function ExamCTA() {
  return (
    <section id="exam" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5"></div>
      <div className="ambient-glow w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30"></div>
      
      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card p-12 md:p-20 rounded-[3rem] text-center border-primary/20 shadow-[0_0_50px_rgba(229,57,53,0.1)] relative overflow-hidden group"
        >
          {/* Animated background effect on hover */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Prove Your <span className="text-gradient-primary">Worth.</span>
            </h2>
            <p className="text-text-muted max-w-2xl mx-auto text-lg md:text-xl leading-relaxed font-light mb-10">
              The entrance exam is designed to test your raw problem-solving abilities and technical intuition. Are you ready to take the first step?
            </p>
            
            <button className="btn-primary px-10 py-5 rounded-2xl text-lg font-bold flex items-center gap-3 mx-auto group">
              <Terminal className="w-6 h-6 group-hover:scale-110 transition-transform" />
              Start Entrance Exam
            </button>
            <p className="mt-6 text-sm text-text-muted font-medium">Time limit: 120 Minutes. Requires standard browser.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
