import { motion, useScroll, useTransform } from 'framer-motion';
import { Terminal, Shield, Code2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRef } from 'react';

const principles = [
  {
    title: 'EXPLORE',
    icon: <Code2 className="w-5 h-5" aria-hidden="true" />,
    desc: 'Question everything. Discover technologies, uncover vulnerabilities, and build a strong foundation through continuous learning.',
  },
  {
    title: 'EXPLOIT',
    icon: <Terminal className="w-5 h-5" aria-hidden="true" />,
    desc: 'Understand how systems fail, think like an attacker, and master ethical techniques to identify real-world security weaknesses.',
  },
  {
    title: 'EXCEL',
    icon: <Shield className="w-5 h-5" aria-hidden="true" />,
    desc: 'Transform knowledge into impact through innovation, collaboration, competitions, and leadership within the security community.',
  },
];

const timeline = [
  { role: 'Curious Student',       desc: 'Curiosity piqued. Attending the first club introductory session to learn what cybersecurity is about.' },
  { role: 'Selected Candidate',    desc: 'Passing the initial screening and challenge rounds to be recruited into a specialized team.' },
  { role: 'Active Member',         desc: 'Gaining access to private training channels, bootcamps, and collaborating on real-world projects.' },
  { role: 'CTF Player',            desc: 'Participating in university-wide and national Capture The Flag contests, ranking on leaderboards.' },
  { role: 'Project Contributor',   desc: 'Developing security tools, auditing systems, or writing educational blogs for the community.' },
  { role: 'Board Member',          desc: 'Taking responsibility for guiding teams, planning events, hosting bootcamps, and managing logistics.' },
  { role: 'Mentor',                desc: 'Passing down expertise to new recruits, guiding research, and fostering the next cohort of hackers.' },
];

export default function Home() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start center', 'end center'] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div style={{ backgroundColor: 'var(--bg-canvas)' }}>

      {/* ── Hero ── */}
      <section
        className="relative min-h-[88vh] flex flex-col items-center justify-center pt-8 pb-24 overflow-hidden mesh-gradient-backdrop"
        aria-labelledby="hero-headline"
      >
        {/* Background grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            backgroundImage: 'radial-gradient(circle, #1a1a1f 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        <div className="max-w-[900px] mx-auto px-6 w-full z-10 flex flex-col items-center text-center">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8 px-3 py-1.5 inline-flex items-center gap-2 rounded-full"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-hairline)',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: 'var(--accent-signal)' }}
              aria-hidden="true"
            />
            <span
              className="font-mono text-[11px] tracking-[0.15em] uppercase"
              style={{ color: 'var(--text-secondary)' }}
            >
              GLA University — First Cybersecurity Initiative
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            id="hero-headline"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[52px] lg:text-[72px] font-semibold leading-[1.05] mb-6"
            style={{
              color: 'var(--text-primary)',
              letterSpacing: '-2.4px',
            }}
          >
            Secure code.<br />
            Defend networks.<br />
            <span style={{ color: 'var(--accent-signal)' }}>Protect the world.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-lg leading-[28px] max-w-xl mb-10"
            style={{ color: 'var(--text-secondary)' }}
          >
            404 Society is the premier student cybersecurity collective of GLA University.
            We foster ethical hackers, vulnerability researchers, and systems defenders.
          </motion.p>

          {/* Two-path CTA */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Link
              to="/join"
              className="btn-primary px-8 py-3.5 rounded-full text-sm flex items-center gap-2"
            >
              INITIATE_ACCESS
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/roadmap"
              className="text-sm font-mono flex items-center gap-1.5 transition-colors duration-150"
              style={{ color: 'var(--text-secondary)' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
            >
              or explore the attack map
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, var(--bg-canvas))' }}
          aria-hidden="true"
        />
      </section>

      {/* ── Core Principles ── */}
      <section
        className="py-24"
        style={{ backgroundColor: 'var(--bg-surface)', borderTop: '1px solid var(--border-hairline)', borderBottom: '1px solid var(--border-hairline)' }}
        aria-labelledby="principles-heading"
      >
        <div className="max-w-[1800px] mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-14">
            <span className="section-eyebrow mb-3">Core Principles</span>
            <h2
              id="principles-heading"
              className="text-[32px] font-semibold leading-[40px]"
              style={{ color: 'var(--text-primary)', letterSpacing: '-1.28px' }}
            >
              The Cyber Society Ethos.
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-5">
            {principles.map((p, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className="glass-card-no-transform p-8 rounded-[8px] flex flex-col items-center text-center"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center mb-5"
                  style={{
                    backgroundColor: 'var(--accent-signal-dim)',
                    color: 'var(--accent-signal)',
                  }}
                >
                  {p.icon}
                </div>
                <h3
                  className="font-mono text-sm font-semibold tracking-[0.1em] mb-3"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Journey Timeline ── */}
      <section
        className="py-28"
        style={{ backgroundColor: 'var(--bg-canvas)' }}
        aria-labelledby="timeline-heading"
      >
        <div className="max-w-[1800px] mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-20">
            <span className="section-eyebrow mb-3">Your Journey</span>
            <h2
              id="timeline-heading"
              className="text-[32px] font-semibold leading-[40px]"
              style={{ color: 'var(--text-primary)', letterSpacing: '-1.28px' }}
            >
              The Path to Mastery.
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto" ref={timelineRef}>
            {/* Background line */}
            <div
              className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
              style={{ backgroundColor: 'var(--border-hairline)' }}
              aria-hidden="true"
            />
            {/* Animated fill line */}
            <motion.div
              className="absolute left-1/2 top-0 w-px -translate-x-1/2 origin-top"
              style={{
                height: lineHeight,
                backgroundColor: 'var(--accent-signal)',
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col gap-12 pb-12">
              {timeline.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className={`flex items-start w-full ${isEven ? 'flex-row' : 'flex-row-reverse'}`}
                  >
                    <div className="w-1/2" aria-hidden="true" />

                    {/* Node dot */}
                    <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center mt-2.5" aria-hidden="true">
                      <div
                        className="w-3.5 h-3.5 rounded-full flex items-center justify-center z-20 relative"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          border: '1.5px solid var(--accent-signal)',
                        }}
                      >
                        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--accent-signal)' }} />
                      </div>
                    </div>

                    {/* Card */}
                    <div className={`w-1/2 ${isEven ? 'pr-12' : 'pl-12'}`}>
                      <div
                        className="p-6 rounded-[8px] transition-all duration-300"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          border: '1px solid var(--border-hairline)',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border-hairline-strong)')}
                        onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border-hairline)')}
                      >
                        <span className="font-mono text-[10px] tracking-widest mb-1 block" style={{ color: 'var(--text-muted)' }}>
                          STAGE {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h4 className="text-lg font-semibold tracking-tight mb-2" style={{ color: 'var(--text-primary)' }}>
                          {item.role}
                        </h4>
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
