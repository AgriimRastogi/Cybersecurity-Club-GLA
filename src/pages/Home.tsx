import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRef, useState } from 'react';

const principles = [
  {
    title: 'EXPLORE',
    desc: 'Question everything. Discover technologies, uncover vulnerabilities, and build a strong foundation through continuous learning.',
  },
  {
    title: 'EXPLOIT',
    desc: 'Understand how systems fail, think like an attacker, and master ethical techniques to identify and demonstrate real-world security weaknesses.',
  },
  {
    title: 'EXCEL',
    desc: 'Transform knowledge into impact through innovation, collaboration, competitions, and leadership within the cybersecurity community.',
  }
];

const timeline = [
  { role: 'Curious Student' },
  { role: 'Selected Candidate' },
  { role: 'Member' },
  { role: 'CTF Player' },
  { role: 'Project Contributor' },
  { role: 'Board Member' },
  { role: 'Mentor' },
];

export default function Home() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"]
  });
  
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-6rem)] flex flex-col items-center justify-center pt-10 pb-20 overflow-hidden">
        {/* Intense Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full z-10 flex flex-col items-center justify-center text-center mt-12">

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl sm:text-7xl lg:text-9xl font-black tracking-tighter leading-[0.9] uppercase mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/30"
          >
            Protect <br className="hidden md:block" />
            <span className="text-primary bg-none bg-clip-border relative inline-block">
              The Club.
              <motion.span
                className="absolute bottom-2 left-0 w-full h-[8px] bg-primary/40 -z-10"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1, delay: 0.8, ease: "circOut" }}
              />
            </span>
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl sm:text-6xl lg:text-1xl font-black tracking-tighter leading-[0.9] uppercase mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/30"
          >
            Protect
            <span className="text-primary bg-none bg-clip-border relative inline-block">
              &nbsp;The World.
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1, delay: 0.8, ease: "circOut" }}
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-lg sm:text-2xl text-text-muted max-w-2xl font-light leading-relaxed mb-12"
          >
            The premier collective of student hackers, researchers, and engineers. Defending networks and discovering vulnerabilities.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <Link to="/join" className="btn-primary px-10 py-5 rounded-none text-lg font-bold tracking-wider uppercase flex items-center gap-3 group skew-x-[-10deg]">
              <span className="skew-x-[10deg] flex items-center gap-2">
                Register Here
                <Terminal className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Interactive Motto Section */}
      <section className="py-24 relative border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-sm font-mono font-bold text-primary uppercase tracking-[0.3em] mb-4">
              Core Principles
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold">
              The Cyber Society <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Ethos.</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {principles.map((principle, idx) => (
              <PrincipleCard key={idx} principle={principle} idx={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline Section */}
      <section className="py-32 relative border-t border-white/5 overflow-hidden">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col items-center text-center mb-24 relative z-10">
            <h2 className="text-sm font-mono font-bold text-primary uppercase tracking-[0.3em] mb-4">
              Your Journey
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold">
              The Path to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Mastery.</span>
            </h3>
          </div>

          <div className="relative max-w-4xl mx-auto" ref={timelineRef}>
            {/* Timeline Background Line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2 rounded-full"></div>
            
            {/* Timeline Animated Glow Line */}
            <motion.div 
              className="absolute left-6 md:left-1/2 top-0 w-[2px] bg-primary -translate-x-1/2 shadow-[0_0_15px_rgba(255,31,31,0.6)] rounded-full origin-top"
              style={{ height: lineHeight }}
            />

            <div className="relative z-10 flex flex-col gap-12 md:gap-24 pb-12">
              {timeline.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className={`flex items-center w-full ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}
                  >
                    {/* Empty Space for Desktop Alternate Layout */}
                    <div className="hidden md:block w-1/2"></div>
                    
                    {/* Node Dot */}
                    <div className="absolute left-6 md:left-1/2 -translate-x-1/2 flex items-center justify-center mt-1">
                      <motion.div 
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                        className="w-4 h-4 rounded-full bg-background border-2 border-primary z-20 relative shadow-[0_0_15px_rgba(255,31,31,0.5)]"
                      >
                        <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping"></div>
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${isEven ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                      <div className="glass-card-no-transform px-8 py-6 rounded-2xl group hover:border-primary/50 hover:shadow-[0_0_25px_rgba(255,31,31,0.1)] transition-all duration-300">
                        <h4 className="text-xl md:text-2xl font-bold text-white group-hover:text-primary transition-colors">
                          {item.role}
                        </h4>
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

function PrincipleCard({ principle, idx }: { principle: any; idx: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ layout: { duration: 0.4, ease: "circOut" }, opacity: { delay: idx * 0.2, duration: 0.6 } }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="glass-card-no-transform rounded-2xl p-8 relative overflow-hidden group cursor-pointer flex flex-col justify-center items-center border border-white/5 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(255,31,31,0.15)] transition-colors duration-500 min-h-[160px]"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary/0 via-primary/0 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
      
      <motion.div layout className="relative z-10 w-full text-center">
        <h3 className="text-3xl lg:text-4xl font-black tracking-widest text-white group-hover:text-primary transition-colors duration-300">
          {principle.title}
        </h3>
      </motion.div>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            layout
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: "1rem" }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.3, ease: "circOut" }}
            className="z-10 w-full"
          >
            <p className="text-text-muted text-sm md:text-base text-center leading-relaxed font-light">
              {principle.desc}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
