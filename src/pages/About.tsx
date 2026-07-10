import ToBeConfirmed from '../components/ToBeConfirmed';

export default function About() {
  return (
    <section className="py-20 relative min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Left Large Text */}
          <div className="lg:w-1/2">
            <h2 className="text-sm font-mono font-bold text-primary uppercase tracking-[0.3em] mb-6 border-b border-primary/20 pb-4 w-max">
              About The Society
            </h2>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8">
              We Don't Just <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Learn</span>. We <span className="italic font-light">Dismantle</span>.
            </h3>
            <p className="text-xl text-text-muted font-light leading-relaxed mb-8">
              Our collective is built on intellectual curiosity and uncompromised ethics. We are a rigorous academic and practical training ground for the next generation of security researchers and engineers.
            </p>
            
            <div className="flex items-center gap-6">
              <p className="text-sm text-text-muted font-medium">You Can Be The Next Black Hat Warrior</p>
            </div>
          </div>

          {/* Right Asymmetric Content - Replaced with ToBeConfirmed */}
          <div className="lg:w-1/2 flex flex-col gap-8 w-full min-h-[400px]">
            <ToBeConfirmed label="MISSION & VISION" className="h-full flex-1" />
          </div>
        </div>

      </div>
    </section>
  );
}
