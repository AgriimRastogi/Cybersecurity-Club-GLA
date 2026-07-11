import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MouseSpotlight from './components/MouseSpotlight';
import Loader from './components/Loader';

const Home         = lazy(() => import('./pages/Home'));
const About        = lazy(() => import('./pages/About'));
const Achievements = lazy(() => import('./pages/Achievements'));
const Team         = lazy(() => import('./pages/Team'));
const Announcements = lazy(() => import('./pages/Announcements'));
const FAQ          = lazy(() => import('./pages/FAQ'));
const Join         = lazy(() => import('./pages/Join'));
const Playground   = lazy(() => import('./pages/Playground'));
const Roadmaps     = lazy(() => import('./pages/Roadmaps'));

function App() {
  return (
    <div
      className="min-h-screen relative flex flex-col"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        color: 'var(--text-primary)',
      }}
    >
      <MouseSpotlight />
      <Navbar />
      <main className="pt-16 flex-1">
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/"             element={<Home />} />
            <Route path="/about"        element={<About />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/team"         element={<Team />} />
            <Route path="/announcements" element={<Announcements />} />
            <Route path="/faq"          element={<FAQ />} />
            <Route path="/join"         element={<Join />} />
            <Route path="/playground"   element={<Playground />} />
            <Route path="/roadmap"      element={<Roadmaps />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;
