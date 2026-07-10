import { motion } from 'framer-motion';

export default function Boards() {
  const boards = [
    { name: 'Executive Board', role: 'Leadership & Strategy', color: 'from-primary/20 to-transparent', accent: 'text-primary' },
    { name: 'Technical Board', role: 'Infrastructure & Ops', color: 'from-accent/20 to-transparent', accent: 'text-accent' },
    { name: 'Research Board', role: 'R&D and Publications', color: 'from-blue-500/20 to-transparent', accent: 'text-blue-400' },
    { name: 'PR & Media', role: 'Brand & Outreach', color: 'from-purple-500/20 to-transparent', accent: 'text-purple-400' },
    { name: 'Events Board', role: 'Logistics & Planning', color: 'from-emerald-500/20 to-transparent', accent: 'text-emerald-400' },
  ];

  return (
    <section id="boards" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Club <span className="text-gradient">Boards.</span>
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto text-lg leading-relaxed font-light">
            Our organizational structure is built to scale excellence. Dedicated teams manage every aspect of the club's operations, ensuring focused execution.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6">
          {boards.map((board, idx) => (
            <motion.div
              key={board.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card p-8 rounded-3xl flex-1 min-w-[280px] max-w-[350px] relative overflow-hidden group cursor-pointer"
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${board.color}`}></div>
              <div className={`absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br ${board.color} blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-white mb-2">{board.name}</h3>
                <p className={`text-sm font-medium tracking-wide ${board.accent}`}>
                  {board.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
