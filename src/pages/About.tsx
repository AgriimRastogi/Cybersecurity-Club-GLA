import { motion } from 'framer-motion';
import { ShieldAlert, Users, Award, BookOpen } from 'lucide-react';

const pillars = [
  {
    title: 'Intellectual Integrity',
    desc: 'We explore technologies with high ethical standards. Our work is strictly focused on research, defense, and educating others safely.',
    icon: <Users className="w-5 h-5" aria-hidden="true" />,
  },
  {
    title: 'Practical Hands-on Learning',
    desc: 'Slide decks do not make a hacker. We focus on real-world training labs, capturing flags, and auditing real systems to build solid competencies.',
    icon: <BookOpen className="w-5 h-5" aria-hidden="true" />,
  },
  {
    title: 'Vulnerability Disclosure',
    desc: 'We act responsibly. When we identify security gaps in our university ecosystem or wider, we report them via ethical channels.',
    icon: <ShieldAlert className="w-5 h-5" aria-hidden="true" />,
  },
  {
    title: 'Academic Excellence',
    desc: 'Cybersecurity is a science. We promote researching emerging threats, publishing technical blogs, and staying active in national academic forums.',
    icon: <Award className="w-5 h-5" aria-hidden="true" />,
  },
];

const stats = [
  { value: '800+', label: 'Members Trained' },
  { value: '4',    label: 'CVEs Reported' },
  { value: '12',   label: 'Events Hosted' },
  { value: '#50',  label: 'National CTF Rank' },
];

export default function About() {
  return (
    <div style={{ backgroundColor: 'var(--bg-canvas)', minHeight: '100vh' }}>

      {/* ── Intro band ── */}
      <section className="py-20 max-w-[1800px] mx-auto px-6" aria-labelledby="about-heading">
        <div className="flex flex-col lg:flex-row gap-16 items-start mb-24">

          {/* Left copy */}
          <div className="lg:w-1/2">
            <span className="section-eyebrow block mb-4">About The Society</span>
            <h1
              id="about-heading"
              className="text-[48px] font-semibold leading-[1.1] mb-8"
              style={{ color: 'var(--text-primary)', letterSpacing: '-2px' }}
            >
              We Don't Just Learn.<br />
              We <em className="font-light not-italic" style={{ color: 'var(--text-secondary)' }}>Understand</em> Systems.
            </h1>
            <p className="text-lg leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
              404 Society is the premier student cybersecurity club of GLA University. Established as the first
              dedicated cybersecurity initiative on campus, our collective provides a rigorous environment for
              practical and research-oriented learning.
            </p>
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              We believe that to secure a system, you must first know how it can fail. Our members train in
              offensive penetration testing, cryptographic principles, malware analysis, and defensive
              configuration — blending theory with high-intensity simulations.
            </p>
          </div>

          {/* Right: Mission + Vision cards */}
          <div className="lg:w-1/2 flex flex-col gap-5 w-full">
            {[
              {
                num: '01',
                label: 'OUR MISSION',
                title: 'Democratizing Cybersecurity Education',
                body: 'To build a strong security culture within our university by providing structured mentorship, hosting hands-on bootcamps, and maintaining a safe testing sandbox where students can experiment without risk.',
              },
              {
                num: '02',
                label: 'OUR VISION',
                title: 'Fostering Next-Gen Security Leaders',
                body: 'To establish GLA University as a recognized hub for cyber research and talent. We aim to breed candidates capable of defending national infrastructures, reporting severe bug bounties, and leading security research labs.',
              },
            ].map(card => (
              <motion.div
                key={card.num}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="p-8 rounded-[8px]"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-hairline)',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.4)',
                }}
              >
                <span className="section-eyebrow block mb-1">{card.num} / {card.label}</span>
                <h4 className="text-xl font-semibold tracking-tight mb-3" style={{ color: 'var(--text-primary)' }}>
                  {card.title}
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {card.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Stats row ── */}
        <div
          className="grid grid-cols-4 gap-px rounded-[8px] overflow-hidden mb-24"
          style={{ backgroundColor: 'var(--border-hairline)' }}
          aria-label="Club statistics"
        >
          {stats.map(stat => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center py-8 px-4 text-center"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <span
                className="font-mono text-[32px] font-semibold mb-1"
                style={{ color: 'var(--accent-signal)' }}
              >
                {stat.value}
              </span>
              <span className="section-eyebrow">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* ── Pillars ── */}
        <div style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: '4rem' }}>
          <div className="text-center mb-14">
            <span className="section-eyebrow block mb-2">Our Foundation</span>
            <h3
              className="text-[32px] font-semibold"
              style={{ color: 'var(--text-primary)', letterSpacing: '-1px' }}
            >
              Core Pillars of 404 Society.
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {pillars.map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.07, duration: 0.45 }}
                className="p-6 rounded-[8px] flex gap-4 items-start"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: 'var(--accent-signal-dim)',
                    color: 'var(--accent-signal)',
                  }}
                >
                  {pillar.icon}
                </div>
                <div>
                  <h4 className="text-base font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                    {pillar.title}
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
