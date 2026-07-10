import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import ToBeConfirmed from '../components/ToBeConfirmed';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [1, 2, 3, 4];

  return (
    <section className="py-20 relative bg-background min-h-screen border-t border-white/5">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-xl">
            <HelpCircle className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Clarifying <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Protocols.</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`glass-card rounded-2xl overflow-hidden transition-all duration-300 ${openIndex === idx ? 'border-primary/40 bg-surface-elevated shadow-[0_0_30px_rgba(255,31,31,0.1)]' : 'border-white/5'}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 md:p-8 text-left outline-none group"
              >
                <span className={`text-lg md:text-xl font-medium tracking-wider transition-colors ${openIndex === idx ? 'text-primary' : 'text-white group-hover:text-primary/70'}`}>
                  QUESTION TO BE CONFIRMED
                </span>
                <span className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openIndex === idx ? 'bg-primary/20 text-primary' : 'bg-white/5 text-text-muted group-hover:bg-white/10'}`}>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-300 ${
                      openIndex === idx ? 'rotate-180' : ''
                    }`}
                  />
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="px-6 md:px-8 pb-8 text-text-muted font-light leading-relaxed text-lg">
                      <ToBeConfirmed label="ANSWER PENDING" className="!p-4" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
