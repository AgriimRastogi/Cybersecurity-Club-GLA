import { motion } from 'framer-motion';
import { Network, ShieldCheck, Terminal, Users, Code, BookOpen } from 'lucide-react';
import ToBeConfirmed from '../components/ToBeConfirmed';

export default function Team() {
  const boards = [
    { name: 'Executive Board', icon: <Network className="w-5 h-5" /> },
    { name: 'Technical Board', icon: <Terminal className="w-5 h-5" /> },
    { name: 'Research Board', icon: <BookOpen className="w-5 h-5" /> },
    { name: 'PR & Media', icon: <Users className="w-5 h-5" /> },
    { name: 'Web Developers', icon: <Code className="w-5 h-5" /> },
  ];

  return (
    <section className="py-20 relative min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center mb-24">
          <h2 className="text-sm font-mono font-bold text-primary uppercase tracking-[0.3em] mb-4">
            The Collective
          </h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            Powered By <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">HackTape.</span>
          </h3>
        </div>

        {/* Faculty Advisor Highlight - Unique Layout */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="relative max-w-4xl mx-auto mb-20 p-px rounded-[2rem] bg-gradient-to-b from-primary/30 to-transparent"
        >
          <div className="glass-panel p-8 md:p-12 rounded-[2rem] flex flex-col md:flex-row items-center gap-8 relative overflow-hidden min-h-[300px]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]"></div>
            
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-background bg-surface-elevated flex items-center justify-center shadow-xl shrink-0 z-10">
              <ShieldCheck className="w-16 h-16 text-primary" />
            </div>
            
            <div className="text-center md:text-left z-10 flex-1 w-full">
              <div className="text-primary font-mono text-sm tracking-widest uppercase mb-6">Faculty Advisor</div>
              <ToBeConfirmed label="ADVISOR TO BE CONFIRMED" className="!p-8" />
            </div>
          </div>
        </motion.div>

        {/* Boards - Grid with varied spans */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 max-w-5xl mx-auto">
          {boards.map((board, idx) => (
            <motion.div
              key={board.name}
              whileHover={{ scale: 1.02 }}
              className={`glass-card p-6 rounded-2xl flex flex-col justify-between group min-h-[250px] ${
                idx < 2 ? 'md:col-span-3' : 'md:col-span-2'
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-text-muted group-hover:text-primary transition-colors border border-white/5">
                  {board.icon}
                </div>
                <h4 className="text-lg font-bold text-white">{board.name}</h4>
              </div>
              <div className="flex-1 mt-4">
                <ToBeConfirmed label="TBC" className="h-full !p-4" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
