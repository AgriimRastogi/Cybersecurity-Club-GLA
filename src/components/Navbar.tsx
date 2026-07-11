import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useMemo } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logoSvg from '../assets/logo.svg';
import logoTextSvg from '../assets/logo-text.svg';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = useMemo(() => [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Achievements', href: '/achievements' },
    { name: 'Team', href: '/team' },
    { name: 'Announcements', href: '/announcements' },
    { name: 'FAQs', href: '/faq' }
  ], []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'py-4' : 'py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          className={`relative flex items-center justify-between rounded-2xl px-6 py-3 transition-all duration-500 ${
            scrolled ? 'glass-panel shadow-lg border border-white/10' : 'bg-transparent border border-transparent'
          }`}
        >
          {/* Logo Container */}
          <div className="flex items-center">
            {/* Desktop Logo */}
            <div className="hidden md:flex flex-col items-center justify-center mt-1">
              <img src={logoSvg} alt="Logo" className="w-10 h-auto mb-1" />
              <img src={logoTextSvg} alt="Cyber Society" className="w-40 h-auto" />
            </div>

            {/* Mobile Logo - Scrolled (Mini & Left aligned) */}
            <div className={`md:hidden flex items-center gap-3 transition-all duration-300 ${
              scrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}>
              <img src={logoSvg} alt="Logo" className="w-6 h-auto" />
              <img src={logoTextSvg} alt="Cyber Society" className="h-3.5 w-auto" />
            </div>

            {/* Mobile Logo - Not Scrolled (Big & Centered outside navbar flow) */}
            <div className={`md:hidden absolute left-1/2 -translate-x-1/2 flex-col items-center justify-center pointer-events-none transition-all duration-300 ${
              !scrolled ? 'opacity-100 top-6 scale-100 flex' : 'opacity-0 top-0 scale-75 hidden'
            }`}>
              <img src={logoSvg} alt="Logo" className="w-12 h-auto mb-2" />
              <img src={logoTextSvg} alt="Cyber Society" className="w-48 h-auto" />
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-sm font-medium transition-colors relative group ${isActive ? 'text-primary' : 'text-text-muted hover:text-white'}`}
                >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 h-[2px] bg-primary transition-all duration-300 rounded-full ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                </Link>
              );
            })}
            <Link to="/join" className="btn-primary px-6 py-2.5 rounded-xl text-sm font-semibold tracking-wide">
              Join Society
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center ml-auto">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-text-muted hover:text-white transition-colors p-1"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full px-6 pt-2 pb-6"
          >
            <div className="glass-panel border border-white/10 rounded-2xl p-6 flex flex-col gap-4 shadow-2xl">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-lg font-medium transition-colors ${isActive ? 'text-primary' : 'text-text-muted hover:text-white'}`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <Link to="/join" onClick={() => setMobileMenuOpen(false)} className="btn-primary px-5 py-3 rounded-xl text-sm font-semibold mt-4 w-full text-center">
                Join Society
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
