import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Do I need prior cybersecurity experience to join?',
      a: 'While prior experience is beneficial, it is not strictly required. We look for strong foundational computer science knowledge, intense curiosity, and the ability to learn complex concepts rapidly.',
    },
    {
      q: 'What is the time commitment?',
      a: 'Active members are expected to commit approximately 10-15 hours per week. This includes general meetings, board-specific projects, and CTF participation.',
    },
    {
      q: 'How does the entrance exam work?',
      a: 'The exam is a remote, timed assessment testing your problem-solving skills, basic programming, networking concepts, and logical reasoning. No specialized security tools are required to pass.',
    },
    {
      q: 'Can graduate students apply?',
      a: 'Yes, both undergraduate and graduate students are welcome to apply during the recruitment cycle.',
    },
  ];

  return (
    <section className="py-32 relative border-t border-white/5 bg-[#080808]">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="text-lg font-medium text-white">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-text-muted transition-transform duration-300 ${
                    openIndex === idx ? 'rotate-180 text-primary' : ''
                  }`}
                />
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-text-muted font-light leading-relaxed">
                      {faq.a}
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
