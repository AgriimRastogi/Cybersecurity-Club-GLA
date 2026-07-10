import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, ChevronRight, ChevronLeft } from 'lucide-react';
import ToBeConfirmed from '../components/ToBeConfirmed';

export default function Announcements() {
  const [activeTab, setActiveTab] = useState<'events' | 'recruitment'>('events');

  // Dummy Calendar generation for visual structure only
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const activeDays = [15, 22, 5]; // just visual highlights

  return (
    <section className="py-20 relative bg-[#050505] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-sm font-mono font-bold text-primary uppercase tracking-[0.3em] mb-4">
            Intel & Schedule
          </h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Announcements</span>
          </h3>
        </div>

        {/* Custom Tab Switcher */}
        <div className="flex justify-center mb-16">
          <div className="glass-panel p-1 rounded-full inline-flex border border-white/5">
            <button 
              onClick={() => setActiveTab('events')}
              className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${activeTab === 'events' ? 'bg-white/10 text-white' : 'text-text-muted hover:text-white'}`}
            >
              Upcoming Events
            </button>
            <button 
              onClick={() => setActiveTab('recruitment')}
              className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${activeTab === 'recruitment' ? 'bg-white/10 text-white' : 'text-text-muted hover:text-white'}`}
            >
              Recruitment
            </button>
          </div>
        </div>

        <div className="max-w-5xl mx-auto min-h-[400px]">
          <AnimatePresence mode="wait">
            {activeTab === 'events' && (
              <motion.div 
                key="events"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid lg:grid-cols-5 gap-8"
              >
                {/* Interactive Calendar UI (Visual representation) */}
                <div className="lg:col-span-2 glass-card rounded-3xl p-8 border border-white/5 flex flex-col justify-between h-[420px]">
                  <div className="flex justify-between items-center mb-6">
                    <h4 className="text-xl font-bold text-white flex items-center gap-2">
                      <CalendarIcon className="w-5 h-5 text-primary" /> October 2026
                    </h4>
                    <div className="flex gap-2">
                      <button className="p-1 text-text-muted hover:text-white"><ChevronLeft className="w-5 h-5" /></button>
                      <button className="p-1 text-text-muted hover:text-white"><ChevronRight className="w-5 h-5" /></button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-7 gap-2 text-center text-xs font-mono text-text-muted mb-2">
                    <div>S</div><div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div>
                  </div>
                  <div className="grid grid-cols-7 gap-2">
                    {/* Padding for month start */}
                    <div className="aspect-square"></div>
                    <div className="aspect-square"></div>
                    {days.map(day => (
                      <div 
                        key={day} 
                        className={`aspect-square flex items-center justify-center rounded-lg text-sm transition-colors cursor-pointer ${
                          activeDays.includes(day) 
                            ? 'bg-primary/20 text-primary font-bold border border-primary/50' 
                            : 'text-text-muted hover:bg-white/5'
                        }`}
                      >
                        {day}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Event List */}
                <div className="lg:col-span-3 space-y-4 h-[420px] flex flex-col">
                  <ToBeConfirmed label="EVENTS TO BE CONFIRMED" className="h-full w-full flex-1" />
                </div>
              </motion.div>
            )}

            {activeTab === 'recruitment' && (
              <motion.div
                key="recruitment"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="glass-card rounded-3xl p-10 border border-white/5 h-[420px] flex flex-col relative"
              >
                {/* Visual anchor line for timeline structure */}
                <div className="absolute top-10 bottom-10 left-[4.5rem] w-px bg-white/10 z-0"></div>
                <ToBeConfirmed label="TIMELINE TO BE CONFIRMED" className="h-full flex-1 z-10 !bg-background/80 backdrop-blur-md" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
