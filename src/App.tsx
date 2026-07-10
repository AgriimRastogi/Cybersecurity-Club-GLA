import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WhatWeDo from './components/WhatWeDo';
import Boards from './components/Boards';
import Timeline from './components/Timeline';
import WhyJoin from './components/WhyJoin';
import FAQ from './components/FAQ';
import ExamCTA from './components/ExamCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-background text-text-main min-h-screen selection:bg-primary/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhatWeDo />
        <Boards />
        <Timeline />
        <WhyJoin />
        <FAQ />
        <ExamCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
