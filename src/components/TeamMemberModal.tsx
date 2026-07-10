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
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/80 backdrop-blur-md cursor-pointer"
          />
          
          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-5xl max-h-[85vh] glass-panel rounded-2xl border border-white/10 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header - Sticky */}
            <div className="shrink-0 flex items-center justify-between p-6 border-b border-white/10 bg-surface/50 backdrop-blur-xl rounded-t-2xl z-10">
              <div>
                <h3 className="text-sm font-mono text-primary tracking-[0.2em] uppercase mb-1">Roster</h3>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">{boardName}</h2>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-text-muted hover:text-white transition-colors border border-white/5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
              {members.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-text-muted">
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 border border-white/5">
                    <Users className="w-6 h-6 opacity-50" />
                  </div>
                  <p className="font-mono text-sm uppercase tracking-widest text-center">
                    No records found in database.<br/>
                    <span className="text-xs text-text-muted/50 mt-2 block">PENDING SYNC</span>
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {members.map(member => (
                    <div key={member.id} className="glass-card-no-transform p-6 rounded-xl flex flex-col">
                      <div className="w-20 h-20 rounded-full bg-white/10 border border-white/10 mb-4 overflow-hidden shrink-0 flex items-center justify-center">
                        {member.imageUrl ? (
                          <img src={member.imageUrl} alt={member.name} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-text-muted font-bold text-xl uppercase">
                            {member.name.charAt(0)}
                          </span>
                        )}
                      </div>
                      <h4 className="text-xl font-bold text-white mb-1">{member.name}</h4>
                      <p className="text-primary text-sm font-mono uppercase tracking-wider mb-4">{member.role}</p>
                      
                      {member.bio && (
                        <p className="text-text-muted text-sm leading-relaxed mb-6 flex-1">
                          {member.bio}
                        </p>
                      )}

                      <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/10">
                        {member.links?.github && (
                          <a href={member.links.github} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-white transition-colors">
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                        {member.links?.linkedin && (
                          <a href={member.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-[#0077b5] transition-colors">
                            <Linkedin className="w-4 h-4" />
                          </a>
                        )}
                        {member.links?.twitter && (
                          <a href={member.links.twitter} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-[#1DA1F2] transition-colors">
                            <Twitter className="w-4 h-4" />
                          </a>
                        )}
                        {member.links?.website && (
                          <a href={member.links.website} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-primary transition-colors">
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
