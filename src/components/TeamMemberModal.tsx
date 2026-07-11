import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Users } from 'lucide-react';
import { Github, Linkedin, Twitter } from './SocialIcons';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio?: string;
  imageUrl?: string;
  links?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    website?: string;
  };
}

interface TeamMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  boardName: string | null;
  members: TeamMember[];
}

export default function TeamMemberModal({ isOpen, onClose, boardName, members }: TeamMemberModalProps) {
  return (
    <AnimatePresence>
      {isOpen && boardName && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-6 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label={`${boardName} roster`}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 cursor-pointer"
            style={{ backgroundColor: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
            className="relative w-full max-w-5xl max-h-[85vh] rounded-[12px] flex flex-col overflow-hidden"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-hairline)',
              boxShadow: '0 24px 48px rgba(0,0,0,0.5), 0 8px 16px rgba(0,0,0,0.3)',
            }}
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div
              className="shrink-0 flex items-center justify-between p-6 z-10"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderBottom: '1px solid var(--border-hairline)',
              }}
            >
              <div>
                <span className="section-eyebrow block mb-1">ROSTER</span>
                <h2
                  className="text-2xl font-semibold tracking-tight"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {boardName}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors outline-none"
                style={{
                  backgroundColor: 'var(--bg-surface-raised)',
                  border: '1px solid var(--border-hairline)',
                  color: 'var(--text-secondary)',
                }}
                aria-label="Close roster modal"
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div
              className="p-6 overflow-y-auto flex-1"
              style={{ backgroundColor: 'var(--bg-canvas)' }}
            >
              {members.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      border: '1px solid var(--border-hairline)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <Users className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="font-mono text-sm uppercase tracking-widest text-center" style={{ color: 'var(--text-secondary)' }}>
                    No records found in database.
                    <br />
                    <span className="text-xs block mt-2" style={{ color: 'var(--text-muted)' }}>PENDING_SYNC</span>
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {members.map(member => (
                    <div
                      key={member.id}
                      className="p-5 rounded-[8px] flex flex-col"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        border: '1px solid var(--border-hairline)',
                      }}
                    >
                      {/* Avatar */}
                      <div
                        className="w-14 h-14 rounded-full mb-4 overflow-hidden shrink-0 flex items-center justify-center"
                        style={{
                          backgroundColor: 'var(--bg-surface-raised)',
                          border: '1px solid var(--border-hairline)',
                        }}
                      >
                        {member.imageUrl ? (
                          <img src={member.imageUrl} alt={member.name} className="w-full h-full object-cover" />
                        ) : (
                          <span
                            className="font-semibold text-lg uppercase"
                            style={{ color: 'var(--accent-signal)' }}
                          >
                            {member.name.charAt(0)}
                          </span>
                        )}
                      </div>

                      <h4 className="text-base font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                        {member.name}
                      </h4>
                      <p className="font-mono text-[10px] uppercase tracking-wider mb-3" style={{ color: 'var(--accent-signal)' }}>
                        {member.role}
                      </p>

                      {member.bio && (
                        <p className="text-sm leading-relaxed flex-1 mb-4" style={{ color: 'var(--text-secondary)' }}>
                          {member.bio}
                        </p>
                      )}

                      {/* Links */}
                      <div
                        className="flex items-center gap-3 mt-auto pt-3"
                        style={{ borderTop: '1px solid var(--border-hairline)' }}
                      >
                        {member.links?.github && (
                          <a
                            href={member.links.github}
                            target="_blank" rel="noopener noreferrer"
                            aria-label={`${member.name} on GitHub`}
                            className="transition-colors duration-150"
                            style={{ color: 'var(--text-muted)' }}
                            onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                        {member.links?.linkedin && (
                          <a
                            href={member.links.linkedin}
                            target="_blank" rel="noopener noreferrer"
                            aria-label={`${member.name} on LinkedIn`}
                            className="transition-colors duration-150"
                            style={{ color: 'var(--text-muted)' }}
                            onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-signal)')}
                            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                          >
                            <Linkedin className="w-4 h-4" />
                          </a>
                        )}
                        {member.links?.twitter && (
                          <a
                            href={member.links.twitter}
                            target="_blank" rel="noopener noreferrer"
                            aria-label={`${member.name} on Twitter`}
                            className="transition-colors duration-150"
                            style={{ color: 'var(--text-muted)' }}
                            onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                          >
                            <Twitter className="w-4 h-4" />
                          </a>
                        )}
                        {member.links?.website && (
                          <a
                            href={member.links.website}
                            target="_blank" rel="noopener noreferrer"
                            aria-label={`${member.name}'s website`}
                            className="transition-colors duration-150"
                            style={{ color: 'var(--text-muted)' }}
                            onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
