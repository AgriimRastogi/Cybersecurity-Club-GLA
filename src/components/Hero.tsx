import { motion } from 'framer-motion';
import { Terminal, ShieldAlert } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Ambient Lighting */}
      <div className="ambient-glow w-[800px] h-[800px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-60"></div>
      
      {/* Background Grid Pattern (Subtle) */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_100%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full z-10 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-8 text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel w-fit border-primary/30">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            <span className="text-xs font-semibold tracking-wider text-text-muted uppercase">Recruitment Now Open</span>
          </div>
          
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.1]">
            <span className="text-gradient">Secure The</span>
            <br />
            <span className="text-gradient-primary">Future.</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-text-muted max-w-xl font-light leading-relaxed">
            Join the premier collective of elite student hackers, researchers, and engineers. Defending networks, discovering vulnerabilities, and shaping the future of cybersecurity.
          </p>
          
          <div className="flex flex-wrap items-center gap-4">
            <button className="btn-primary px-8 py-4 rounded-xl text-base font-semibold flex items-center gap-2 group">
              Start Entrance Exam
              <Terminal className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="btn-secondary px-8 py-4 rounded-xl text-base font-semibold">
              Explore Research
            </button>
          </div>
          
          {/* Stats */}
          <div className="flex items-center gap-8 pt-8 border-t border-white/10">
            <div>
              <div className="text-3xl font-bold text-white mb-1">50+</div>
              <div className="text-sm text-text-muted font-medium">Active Members</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">12</div>
              <div className="text-sm text-text-muted font-medium">CTF Wins</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">0-Days</div>
              <div className="text-sm text-text-muted font-medium">Discovered</div>
            </div>
          </div>
        </motion.div>

        {/* Right Content - Abstract SVG/Network */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="relative hidden lg:block h-[600px]"
        >
          {/* Floating Glass Panels */}
          <motion.div 
            animate={{ y: [0, -20, 0] }} 
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[10%] right-[10%] glass-panel p-6 rounded-2xl w-64 shadow-2xl backdrop-blur-xl border-t-white/20"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">System Secured</div>
                <div className="text-xs text-text-muted">No vulnerabilities found</div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[85%] rounded-full"></div>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-accent w-[60%] rounded-full"></div>
              </div>
            </div>
          </motion.div>

          {/* Animated SVG Network Structure */}
          <div className="absolute inset-0 flex items-center justify-center mix-blend-screen opacity-70">
            <svg width="500" height="500" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
              <motion.circle 
                cx="250" cy="250" r="150" 
                stroke="url(#paint0_linear)" strokeWidth="1" strokeDasharray="4 8"
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              />
              <motion.circle 
                cx="250" cy="250" r="200" 
                stroke="rgba(255,107,107,0.2)" strokeWidth="1"
                animate={{ rotate: -360 }}
                transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
              />
              <motion.path 
                d="M100 250 L400 250 M250 100 L250 400" 
                stroke="rgba(255,255,255,0.05)" strokeWidth="1"
              />
              <circle cx="250" cy="250" r="4" fill="#E53935" />
              <circle cx="100" cy="250" r="3" fill="#9CA3AF" />
              <circle cx="400" cy="250" r="3" fill="#9CA3AF" />
              <circle cx="250" cy="100" r="3" fill="#9CA3AF" />
              <circle cx="250" cy="400" r="3" fill="#9CA3AF" />
              
              <defs>
                <linearGradient id="paint0_linear" x1="100" y1="100" x2="400" y2="400" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#E53935" />
                  <stop offset="1" stopColor="transparent" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
