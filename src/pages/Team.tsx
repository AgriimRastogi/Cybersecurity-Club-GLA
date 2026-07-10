import { Network, Terminal, Users, Code, BookOpen } from 'lucide-react';
import { useState } from 'react';
import ToBeConfirmed from '../components/ToBeConfirmed';
import TeamMemberModal, { type TeamMember } from '../components/TeamMemberModal';
import TiltCard from '../components/TiltCard';

export default function Team() {
  const boards = [
    { name: 'Executive Board', icon: <Network className="w-5 h-5" /> },
    { name: 'Technical Board', icon: <Terminal className="w-5 h-5" /> },
    { name: 'Research Board', icon: <BookOpen className="w-5 h-5" /> },
    { name: 'PR & Media', icon: <Users className="w-5 h-5" /> },
    { name: 'Web Developers', icon: <Code className="w-5 h-5" /> },
  ];

  const [selectedBoard, setSelectedBoard] = useState<string | null>(null);

  // Future data implementation hook
  const boardMembers: Record<string, TeamMember[]> = {
    'Executive Board': [],
    'Technical Board': [],
    'Research Board': [],
    'PR & Media': [],
    'Web Developers': [],
  };

  return (
    <section className="py-20 relative min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center mb-24">
          <h2 className="text-sm font-mono font-bold text-primary uppercase tracking-[0.3em] mb-4">
            The Collective
          </h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            Powered By <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">HackTape.</span>
          </h3>
        </div>
        
        {/* Boards - Grid with varied spans */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 max-w-5xl mx-auto">
          {boards.map((board, idx) => (
            <TiltCard
              key={board.name}
              onClick={() => setSelectedBoard(board.name)}
              className={`min-h-[250px] ${
                idx < 2 ? 'md:col-span-3' : 'md:col-span-2'
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-text-muted group-hover:text-primary transition-colors border border-white/5">
                  {board.icon}
                </div>
                <h4 className="text-lg font-bold text-white">{board.name}</h4>
              </div>
              <div className="flex-1 mt-4">
                <ToBeConfirmed label="TBC" className="h-full !p-4" />
              </div>
            </TiltCard>
          ))}
        </div>

      </div>

      <TeamMemberModal 
        isOpen={selectedBoard !== null}
        onClose={() => setSelectedBoard(null)}
        boardName={selectedBoard}
        members={selectedBoard ? (boardMembers[selectedBoard] || []) : []}
      />
    </section>
  );
}
