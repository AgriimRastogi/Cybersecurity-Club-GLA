import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useMemo } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logoSvg from '../assets/logo.svg';
import logoTextSvg from '../assets/logo-text.svg';

export default function Navbar() {
  const [scrolled, setScrolled]         = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = useMemo(() => [
    { name: 'HOME',         href: '/' },
    { name: 'ABOUT',        href: '/about' },
    { name: 'ROADMAP',      href: '/roadmap' },
    { name: 'PLAYGROUND',   href: '/playground' },
    { name: 'EVENTS',       href: '/announcements' },
    { name: 'ACHIEVEMENTS', href: '/achievements' },
    { name: 'TEAM',         href: '/team' },
    { name: 'FAQS',         href: '/faq' },
  ], []);

  return (
    <nav
      className="fixed top-0 w-full z-50 transition-all duration-300"
      style={{ borderBottom: scrolled ? '1px solid var(--border-hairline)' : '1px solid transparent' }}
    >
      <div
        className="w-full transition-all duration-300"
        style={{ backgroundColor: scrolled ? 'var(--bg-surface)' : 'transparent' }}
      >
        <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 outline-none rounded-md"
            aria-label="404 Society — Home"
          >
            <img src={logoSvg}     alt="" className="w-9 h-9 object-contain" aria-hidden="true" />
            <img src={logoTextSvg} alt="404 Society" className="h-5 w-auto object-contain" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-4">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className="relative px-3 py-1.5 text-[14px] tracking-[0.08em] font-mono outline-none rounded-md transition-colors duration-150"
                  style={{ color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute -bottom-0.5 left-3 right-3 h-[1.5px] rounded-full"
                      style={{ backgroundColor: 'var(--accent-signal)' }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Join CTA */}
          <div className="hidden md:block">
            <Link
              to="/join"
              className="btn-primary px-5 py-2 rounded-[6px] text-[14px] tracking-[0.08em] font-mono"
            >
              &gt; JOIN_404
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 rounded-md outline-none transition-colors"
            style={{ color: 'var(--text-secondary)' }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
            className="md:hidden absolute top-full left-0 w-full"
            style={{ backgroundColor: 'var(--bg-surface)', borderBottom: '1px solid var(--border-hairline)' }}
          >
            <div className="max-w-[1400px] mx-auto px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2.5 text-[14px] tracking-[0.08em] font-mono rounded-md transition-colors outline-none"
                    style={{
                      color: isActive ? 'var(--accent-signal)' : 'var(--text-secondary)',
                      borderLeft: isActive ? '2px solid var(--accent-signal)' : '2px solid transparent',
                    }}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <Link
                to="/join"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary mt-3 px-5 py-2.5 rounded-[6px] text-[14px] tracking-[0.08em] font-mono text-center"
              >
                &gt; JOIN_404
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
