import { motion } from 'framer-motion';
import { FileText, TerminalSquare, UserCheck, Users2, Award } from 'lucide-react';

export default function Timeline() {
  const steps = [
    { title: 'Applications Open', icon: <FileText className="w-5 h-5" />, date: 'Sept 1 - Sept 15' },
    { title: 'Entrance Exam', icon: <TerminalSquare className="w-5 h-5" />, date: 'Sept 20' },
    { title: 'Shortlisting', icon: <UserCheck className="w-5 h-5" />, date: 'Sept 25' },
    { title: 'Technical Interview', icon: <Users2 className="w-5 h-5" />, date: 'Oct 1 - Oct 5' },
    { title: 'Induction', icon: <Award className="w-5 h-5" />, date: 'Oct 10' },
  ];

  return (
    <section id="recruitment" className="py-32 relative border-t border-white/5 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Recruitment <span className="text-gradient">Timeline.</span>
          </h2>
          <p className="text-text-muted max-w-2xl text-lg leading-relaxed font-light">
            Our selection process is highly competitive, designed to identify passion, aptitude, and cultural fit. Prepare yourself for the challenge.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2"></div>
          
          <div className="space-y-12">
            {steps.map((step, idx) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`flex flex-col md:flex-row gap-8 relative ${
                  idx % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Node */}
                <div className="absolute left-0 md:left-1/2 w-14 h-14 rounded-full glass-panel flex items-center justify-center border border-white/20 z-10 md:-translate-x-1/2 shadow-[0_0_20px_rgba(229,57,53,0.2)]">
                  <div className="text-primary">{step.icon}</div>
                </div>

                {/* Content Card */}
                <div className={`ml-20 md:ml-0 md:w-1/2 flex ${idx % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}>
                  <div className={`glass-card p-6 rounded-2xl w-full md:w-[85%] ${
                    idx % 2 === 0 ? 'md:ml-12' : 'md:mr-12'
                  }`}>
                    <div className="text-sm font-semibold text-primary mb-2 tracking-wider">{step.date}</div>
                    <h3 className="text-xl font-bold text-white">{step.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
