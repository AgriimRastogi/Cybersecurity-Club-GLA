import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: 'Do I need programming or security experience to join?',
    a: 'Absolutely not. 404 Society is designed as an entry point for university students. We teach everything from scratch, starting with fundamental Linux administration, simple scripting, and network topologies before diving into vulnerability exploitation.',
  },
  {
    q: 'Are the activities in this club legal?',
    a: 'Yes, completely. We strictly practice "Ethical Hacking". All challenges, sandbox labs, and mock attacks are hosted in our controlled environments. Every member is required to sign a strict Code of Conduct detailing responsible disclosure principles.',
  },
  {
    q: 'What is a CTF (Capture The Flag)?',
    a: 'Capture The Flag is an educational hacking competition. You are presented with a series of challenges (Web Exploitation, Reverse Engineering, Cryptography, etc.). Finding vulnerabilities reveals a secret key string, e.g., FLAG{hacker_mode_engaged}, which you submit for points.',
  },
  {
    q: 'How can I participate in the club projects?',
    a: 'Once selected through our recruitment cycle, you will get access to our Slack channel and internal lab platforms. You can volunteer for team projects, write blogs, or represent the university in national CTF contests.',
  },
  {
    q: 'Is there a membership fee?',
    a: 'No. 404 Society is a free student initiative fully supported by GLA University. All training materials, lab access, and event participation are provided at no cost to enrolled students.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div style={{ backgroundColor: 'var(--bg-canvas)', minHeight: '100vh' }}>
      <section
        className="py-20 max-w-4xl mx-auto px-6"
        aria-labelledby="faq-heading"
      >
        <div className="text-center mb-16">
          <span className="section-eyebrow block mb-4">Frequently Asked Questions</span>
          <h2
            id="faq-heading"
            className="text-[32px] font-semibold"
            style={{ color: 'var(--text-primary)', letterSpacing: '-1px' }}
          >
            Clarifying Protocols.
          </h2>
        </div>

        <div className="space-y-3" role="list">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                role="listitem"
                className="rounded-[8px] overflow-hidden transition-all duration-200"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: `1px solid ${isOpen ? 'var(--accent-signal)' : 'var(--border-hairline)'}`,
                }}
              >
                <button
                  id={`faq-trigger-${idx}`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left outline-none"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                >
                  <span
                    className="text-base font-semibold flex items-center gap-3 transition-colors duration-150"
                    style={{ color: isOpen ? 'var(--accent-signal)' : 'var(--text-primary)' }}
                  >
                    <HelpCircle
                      className="w-5 h-5 shrink-0"
                      aria-hidden="true"
                      style={{ color: isOpen ? 'var(--accent-signal)' : 'var(--text-muted)' }}
                    />
                    {faq.q}
                  </span>
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 ml-4 transition-all duration-150"
                    style={{
                      backgroundColor: isOpen ? 'var(--accent-signal-dim)' : 'var(--bg-surface-raised)',
                      color: isOpen ? 'var(--accent-signal)' : 'var(--text-muted)',
                    }}
                  >
                    <ChevronDown
                      className="w-4 h-4 transition-transform duration-300"
                      style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${idx}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${idx}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                    >
                      <div
                        className="px-6 pb-6 text-sm leading-relaxed"
                        style={{
                          borderTop: '1px solid var(--border-hairline)',
                          paddingTop: '1rem',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
