import { Network, Terminal, Users, Code, BookOpen } from 'lucide-react';
import { useState } from 'react';
import TeamMemberModal, { type TeamMember } from '../components/TeamMemberModal';

const boards = [
  {
    name: 'Executive Board',
    icon: <Network className="w-5 h-5" aria-hidden="true" />,
    desc: 'The governing body responsible for strategy, university compliance, administration, and overall direction of the club.',
    count: 3,
  },
  {
    name: 'Technical Team',
    icon: <Terminal className="w-5 h-5" aria-hidden="true" />,
    desc: 'Builds technical labs, organizes CTF tournaments, hosts bootcamps, and mentors members on offensive & defensive security.',
    count: 4,
  },
  {
    name: 'Research & Development (R&D) Team',
    icon: <BookOpen className="w-5 h-5" aria-hidden="true" />,
    desc: 'Investigates emerging vulnerabilities, designs proof-of-concepts, writes blogs, and prepares advanced training resources.',
    count: 3,
  },
  {
    name: 'PR & Creative Board',
    icon: <Users className="w-5 h-5" aria-hidden="true" />,
    desc: 'Maintains branding, designs posters and social media outreach campaigns, and manages club photography and digital presence.',
    count: 3,
  },
  {
    name: 'Corporate Relations (CR) & Events Team',
    icon: <Code className="w-5 h-5" aria-hidden="true" />,
    desc: 'Secures sponsorships, coordinates guest seminars, liaises with industry professionals, and manages event logistics.',
    count: 3,
  },
];

const boardMembers: Record<string, TeamMember[]> = {
  'Executive Board': [
    { id: 'exec-1', name: 'Akshat Gaur',    role: 'President & Founder',  bio: 'Vulnerability researcher and software engineer. Oversees general operations and coordinates club roadmap with GLA administration.',         links: { github: 'https://github.com', linkedin: 'https://linkedin.com' } },
    { id: 'exec-2', name: 'Rohan Sharma',   role: 'Vice President',        bio: 'Specializes in cloud security and network configuration. Manages cross-departmental tasks and university relations.',                           links: { github: 'https://github.com', linkedin: 'https://linkedin.com' } },
    { id: 'exec-3', name: 'Ishita Verma',   role: 'General Secretary',     bio: 'Drives administrative compliance, financial oversight, and maintains club records and documentations.',                                          links: { linkedin: 'https://linkedin.com' } },
  ],
  'Technical Team': [
    { id: 'tech-1', name: 'Karan Malhotra', role: 'Technical Lead',         bio: 'Active CTF player focusing on Web Exploitation and SQL injection vectors. Designs internal labs for the society.',                            links: { github: 'https://github.com', linkedin: 'https://linkedin.com', twitter: 'https://twitter.com' } },
    { id: 'tech-2', name: 'Aaryan Singh',   role: 'CTF Platform Administrator', bio: 'Manages club server infrastructure, builds custom CTFd boxes, and designs binary patching problems.',                                      links: { github: 'https://github.com' } },
    { id: 'tech-3', name: 'Sneha Patel',    role: 'Linux Systems Instructor', bio: 'Teaches Bash scripting, server hardening, and kernel-level vulnerabilities during weekly hands-on labs.',                                    links: { linkedin: 'https://linkedin.com' } },
    { id: 'tech-4', name: 'Priyansh Gupta', role: 'Network Auditing Lead',  bio: 'Conducts packet-level analysis workshops and trains students in Wireshark and firewall configurations.',                                       links: { github: 'https://github.com', linkedin: 'https://linkedin.com' } },
  ],
  'Research & Development (R&D) Team': [
    { id: 'rd-1', name: 'Divyansh Dixit', role: 'Research Lead',           bio: 'Conducts malware analysis and reverse engineering. Regularly audits local open-source systems for logical errors.',                             links: { github: 'https://github.com', website: 'https://example.com' } },
    { id: 'rd-2', name: 'Meera Johar',    role: 'Threat Intel Analyst',    bio: 'Monitors dark web threat feeds and emerging ransomware behaviors. Prepares weekly "Vulnerability Reports" for members.',                        links: { linkedin: 'https://linkedin.com' } },
    { id: 'rd-3', name: 'Aditya Roy',     role: 'Cryptography Analyst',    bio: 'Focuses on cryptographic math, secure hashing practices, and custom decoding challenges for CTF events.',                                      links: { github: 'https://github.com' } },
  ],
  'PR & Creative Board': [
    { id: 'pr-1', name: 'Tanya Goel',     role: 'PR & Branding Lead',     bio: 'Manages social media engagement and club outreach strategies. Ensures standard UI aesthetic templates across public platforms.',                 links: { linkedin: 'https://linkedin.com' } },
    { id: 'pr-2', name: 'Rahul Mishra',   role: 'Creative Designer',       bio: 'Graphic designer responsible for creating event banners, posters, and club branding assets.',                                                   links: { website: 'https://example.com' } },
    { id: 'pr-3', name: 'Zoya Qureshi',   role: 'Content Strategist',      bio: 'Writes promotional campaigns, event copy, and proofreads official publications to ensure clear branding voice.',                                links: { twitter: 'https://twitter.com' } },
  ],
  'Corporate Relations (CR) & Events Team': [
    { id: 'cr-1', name: 'Siddharth Sen',   role: 'CR Lead',                bio: 'Interfaces with corporate sponsors, external industry mentors, and university administration to organize guest sessions.',                      links: { linkedin: 'https://linkedin.com' } },
    { id: 'cr-2', name: 'Ananya Gupta',    role: 'Logistics Manager',       bio: 'Coordinates on-campus event booking, hardware lab access, refreshment planning, and certification distributions.',                              links: { linkedin: 'https://linkedin.com' } },
    { id: 'cr-3', name: 'Rishabh Mehta',   role: 'Sponsorship Coordinator', bio: 'Works closely with regional tech companies to gather funding and hardware sponsorships for hackathons.',                                       links: { github: 'https://github.com' } },
  ],
};

export default function Team() {
  const [selectedBoard, setSelectedBoard] = useState<string | null>(null);

  return (
    <div style={{ backgroundColor: 'var(--bg-canvas)', minHeight: '100vh' }}>
      <section className="py-20 max-w-[1400px] mx-auto px-6" aria-labelledby="team-heading">

        <div className="text-center mb-20">
          <span className="section-eyebrow block mb-4">The Collective</span>
          <h1
            id="team-heading"
            className="text-[48px] font-semibold leading-[1.1] mb-4"
            style={{ color: 'var(--text-primary)', letterSpacing: '-2px' }}
          >
            Powered By Student Talents.
          </h1>
          <p className="text-sm leading-relaxed max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Our organizational structure is split into five distinct boards, coordinating to run training programs and research projects.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {boards.map(board => (
            <button
              key={board.name}
              onClick={() => setSelectedBoard(board.name)}
              className="p-6 rounded-[8px] flex flex-col justify-between text-left cursor-pointer group transition-all duration-200 min-h-[220px] outline-none"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-hairline)',
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--accent-signal)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border-hairline)')}
              aria-label={`View ${board.name} roster`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{
                      backgroundColor: 'var(--accent-signal-dim)',
                      color: 'var(--accent-signal)',
                    }}
                  >
                    {board.icon}
                  </div>
                  <span
                    className="badge badge-surface font-mono text-[10px] tracking-wider"
                  >
                    {board.count} Members
                  </span>
                </div>
                <h3
                  className="text-base font-semibold mb-2 transition-colors duration-150"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {board.name}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {board.desc}
                </p>
              </div>
              <div
                className="mt-4 font-mono text-[11px] flex items-center gap-1.5 pt-2 transition-all duration-200"
                style={{ color: 'var(--accent-signal)' }}
              >
                <span>View Board Roster</span>
                <span aria-hidden="true">&rarr;</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <TeamMemberModal
        isOpen={selectedBoard !== null}
        onClose={() => setSelectedBoard(null)}
        boardName={selectedBoard}
        members={selectedBoard ? (boardMembers[selectedBoard] || []) : []}
      />
    </div>
  );
}
