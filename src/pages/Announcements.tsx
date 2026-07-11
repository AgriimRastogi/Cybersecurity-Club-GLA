import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, MapPin, Clock } from 'lucide-react';

const mockEvents = [
  {
    day: 5,
    title: 'Web Application Hacking 101',
    desc: 'An entry-level session covering OWASP Top 10 vulnerabilities, concentrating on SQL Injections and XSS filters.',
    time: '2:00 PM – 4:00 PM',
    location: 'Lab 3, Academic Block C',
  },
  {
    day: 15,
    title: 'Intro to Capture The Flag (CTF) Bootcamp',
    desc: 'Hands-on training on CTF jeopardy categories: Cryptography, Forensics, and Reverse Engineering.',
    time: '11:00 AM – 3:00 PM',
    location: 'Seminar Hall, Block A',
  },
  {
    day: 22,
    title: '404 Society Internal CTF Qualifier',
    desc: 'Our first university-wide competitive hacking contest. Top scorers get directly recruited into the Technical Team.',
    time: '10:00 AM – 6:00 PM',
    location: 'CTFd Platform (Online)',
  },
];

const recruitmentStages = [
  { step: '01', title: 'Online Screening',             desc: 'A basic registration questionnaire reviewing your coding background, field interest, and tech experience.' },
  { step: '02', title: 'Practical Cyber Lab Challenge', desc: 'A 24-hour jeopardy-style lab featuring introductory decryption, password cracking, and vulnerability exploits.' },
  { step: '03', title: 'Team-Fit Group Review',         desc: 'An interactive brainstorming round assessing collaborative problem-solving on a mock data-breach incident.' },
  { step: '04', title: 'Technical & Board Interview',   desc: 'A direct conversation reviewing your domain knowledge, research goals, and past computer science projects.' },
  { step: '05', title: 'Official Cohort Selection',     desc: 'Onboarding session granting server credentials, Slack workspace access, and division assignment.' },
];

const ACTIVE_DAYS = [5, 15, 22];
const DAY_COUNT   = 30;
const BLANK_COUNT = 2; // October offset

export default function Announcements() {
  const [activeTab, setActiveTab] = useState<'events' | 'recruitment'>('events');

  return (
    <div style={{ backgroundColor: 'var(--bg-canvas)', minHeight: '100vh' }}>
      <section className="py-20 max-w-[1400px] mx-auto px-6" aria-labelledby="announcements-heading">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="section-eyebrow block mb-4">Intel & Schedule</span>
          <h1
            id="announcements-heading"
            className="text-[48px] font-semibold leading-[1.1]"
            style={{ color: 'var(--text-primary)', letterSpacing: '-2px' }}
          >
            Announcements & Events
          </h1>
        </div>

        {/* Tab switcher */}
        <div className="flex justify-center mb-14" role="tablist" aria-label="View events or recruitment timeline">
          <div
            className="p-1 rounded-full inline-flex"
            style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-hairline)' }}
          >
            {(['events', 'recruitment'] as const).map(tab => {
              const active = activeTab === tab;
              const label  = tab === 'events' ? 'Upcoming Events' : 'Recruitment Timeline';
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  role="tab"
                  aria-selected={active}
                  aria-controls={`panel-${tab}`}
                  id={`tab-${tab}`}
                  className="px-8 py-2.5 rounded-full font-mono text-sm font-medium transition-all duration-200 outline-none"
                  style={{
                    backgroundColor: active ? 'var(--text-primary)' : 'transparent',
                    color:           active ? 'var(--bg-canvas)'   : 'var(--text-secondary)',
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Panels */}
        <div className="max-w-5xl mx-auto min-h-[400px]">
          <AnimatePresence mode="wait">

            {/* Events panel */}
            {activeTab === 'events' && (
              <motion.div
                key="events"
                id="panel-events"
                role="tabpanel"
                aria-labelledby="tab-events"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="grid lg:grid-cols-5 gap-6"
              >
                {/* Calendar */}
                <div
                  className="lg:col-span-2 rounded-[8px] p-6 flex flex-col h-[360px]"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    border: '1px solid var(--border-hairline)',
                  }}
                >
                  <div className="flex justify-between items-center mb-5">
                    <h4 className="text-sm font-semibold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                      <CalendarIcon className="w-4 h-4" aria-hidden="true" style={{ color: 'var(--accent-signal)' }} />
                      October 2026
                    </h4>
                  </div>

                  <div
                    className="grid grid-cols-7 gap-px text-center font-mono text-[10px] mb-2"
                    style={{ color: 'var(--text-muted)' }}
                    aria-label="Calendar day labels"
                  >
                    {['S','M','T','W','T','F','S'].map((d, i) => (
                      <div key={i}>{d}</div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1 flex-1" aria-label="October 2026 calendar">
                    {Array.from({ length: BLANK_COUNT }).map((_, i) => (
                      <div key={`blank-${i}`} aria-hidden="true" />
                    ))}
                    {Array.from({ length: DAY_COUNT }, (_, i) => i + 1).map(day => {
                      const hasEvent = ACTIVE_DAYS.includes(day);
                      return (
                        <div
                          key={day}
                          className="aspect-square flex items-center justify-center rounded-[4px] font-mono text-xs transition-colors duration-150 cursor-default"
                          style={{
                            backgroundColor: hasEvent ? 'var(--accent-signal)' : 'transparent',
                            color:           hasEvent ? '#ffffff' : 'var(--text-secondary)',
                            border: hasEvent ? 'none' : '1px solid transparent',
                          }}
                          aria-label={hasEvent ? `${day} October — event scheduled` : String(day)}
                        >
                          {day}
                        </div>
                      );
                    })}
                  </div>

                  <p className="font-mono text-[10px] mt-3" style={{ color: 'var(--text-secondary)' }}>
                    * Filled dates indicate active event days.
                  </p>
                </div>

                {/* Event list */}
                <div className="lg:col-span-3 space-y-4">
                  {mockEvents.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-[8px] transition-colors duration-150"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        border: '1px solid var(--border-hairline)',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border-hairline-strong)')}
                      onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border-hairline)')}
                    >
                      <div className="flex items-start gap-4 mb-2">
                        <span className="badge badge-signal shrink-0">
                          OCT 0{item.day}
                        </span>
                        <h4 className="text-base font-semibold leading-tight" style={{ color: 'var(--text-primary)' }}>
                          {item.title}
                        </h4>
                      </div>
                      <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
                        {item.desc}
                      </p>
                      <div className="flex flex-wrap gap-4 font-mono text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          {item.time}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                          {item.location}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Recruitment panel */}
            {activeTab === 'recruitment' && (
              <motion.div
                key="recruitment"
                id="panel-recruitment"
                role="tabpanel"
                aria-labelledby="tab-recruitment"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="rounded-[8px] p-8"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                <div className="mb-10">
                  <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                    How to Join the Cohort
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    Recruitments happen once per semester. Follow our 5-step evaluation protocol:
                  </p>
                </div>

                {/* Node graph — linear inline */}
                <div className="relative">
                  {/* Connecting line behind nodes */}
                  <div
                    className="absolute top-5 left-0 right-0 h-px"
                    style={{ backgroundColor: 'var(--border-hairline)', margin: '0 2.5rem' }}
                    aria-hidden="true"
                  />

                  {/* Nodes row */}
                  <div className="grid grid-cols-5 gap-4 relative z-10">
                    {recruitmentStages.map((stage, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.08, duration: 0.35 }}
                        className="flex flex-col items-center text-center"
                      >
                        {/* Node dot */}
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center mb-4 font-mono text-sm font-semibold"
                          style={{
                            backgroundColor: 'var(--bg-canvas)',
                            border: '2px solid var(--accent-signal)',
                            color: 'var(--accent-signal)',
                          }}
                          aria-hidden="true"
                        >
                          {stage.step}
                        </div>
                        <h4 className="text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                          {stage.title}
                        </h4>
                        <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          {stage.desc}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
