import { motion } from 'framer-motion';
import { Trophy, Users, Rocket, ShieldAlert, Bug, Search } from 'lucide-react';

const achievements = [
  {
    category: 'Competitions',
    badgeClass: 'badge-cat-competitions',
    icon: <Trophy className="w-5 h-5" aria-hidden="true" />,
    title: 'Top 50 Rank — National CTF Championship',
    desc: 'Our competitive hacking team ranked in the Top 50 among 1,000+ colleges nationwide in the annual Inter-University CTF Championship.',
    meta: 'October 2025',
  },
  {
    category: 'Workshops',
    badgeClass: 'badge-cat-workshops',
    icon: <Users className="w-5 h-5" aria-hidden="true" />,
    title: '1,200+ Students Educated',
    desc: 'Hosted 8 on-campus seminars and live bootcamps on SQL injections, social engineering awareness, and safe password practices.',
    meta: 'Academic Year 2025–26',
  },
  {
    category: 'Hackathons',
    badgeClass: 'badge-cat-hackathons',
    icon: <Rocket className="w-5 h-5" aria-hidden="true" />,
    title: 'Smart India Hackathon — Finalists',
    desc: 'Two teams from our cybersecurity cohort selected as finalists in SIH under Ministry of Defense problem statements.',
    meta: 'December 2025',
  },
  {
    category: 'Milestones',
    badgeClass: 'badge-cat-milestones',
    icon: <ShieldAlert className="w-5 h-5" aria-hidden="true" />,
    title: 'Responsible Disclosure Programs',
    desc: 'Discovered and safely reported 4 critical security bugs on local education portals, earning official letters of appreciation.',
    meta: 'Ongoing Initiative',
  },
  {
    category: 'Milestones',
    badgeClass: 'badge-cat-milestones',
    icon: <Bug className="w-5 h-5" aria-hidden="true" />,
    title: 'Bug Bounty Recognition — HackerOne',
    desc: 'Two society members earned public acknowledgments on HackerOne for responsibly disclosing IDOR vulnerabilities in SaaS platforms.',
    meta: 'March 2026',
  },
  {
    category: 'Workshops',
    badgeClass: 'badge-cat-workshops',
    icon: <Search className="w-5 h-5" aria-hidden="true" />,
    title: 'University Portal Security Audit',
    desc: 'Conducted a comprehensive security audit of GLA\'s student portal, identifying and reporting 6 misconfigurations to the IT department.',
    meta: 'January 2026',
  },
];

export default function Achievements() {
  return (
    <div style={{ backgroundColor: 'var(--bg-canvas)', minHeight: '100vh' }}>
      <section className="py-20 max-w-[1400px] mx-auto px-6" aria-labelledby="achievements-heading">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div className="max-w-xl">
            <span className="section-eyebrow block mb-4">Track Record</span>
            <h1
              id="achievements-heading"
              className="text-[48px] font-semibold leading-[1.1]"
              style={{ color: 'var(--text-primary)', letterSpacing: '-2px' }}
            >
              Proven Excellence.
            </h1>
          </div>
          <p className="text-sm leading-relaxed max-w-sm" style={{ color: 'var(--text-secondary)' }}>
            We don't just talk about security. We practice our skills in the field and compete at the highest national levels.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-5">
          {achievements.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06, duration: 0.45 }}
              className="p-8 rounded-[8px] flex flex-col justify-between min-h-[240px] group transition-all duration-200"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-hairline)',
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border-hairline-strong)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border-hairline)')}
            >
              <div>
                {/* Category badge + icon */}
                <div className="flex justify-between items-center mb-6">
                  <span className={`badge ${item.badgeClass}`}>
                    {item.category}
                  </span>
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: 'var(--accent-signal-dim)',
                      color: 'var(--accent-signal)',
                    }}
                  >
                    {item.icon}
                  </div>
                </div>

                <h3
                  className="text-xl font-semibold tracking-tight mb-3 transition-colors duration-200"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {item.desc}
                </p>
              </div>

              {/* Footer row */}
              <div
                className="pt-4 mt-6 flex justify-between items-center font-mono text-[11px]"
                style={{
                  borderTop: '1px solid var(--border-hairline)',
                  color: 'var(--text-secondary)',
                }}
              >
                <span>Verified Intel</span>
                <span>{item.meta}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
