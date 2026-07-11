import { useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logoSvg from '../assets/logo.svg';
import logoTextSvg from '../assets/logo-text.svg';

type SocialIconProps = { className?: string };

function DiscordIcon({ className }: SocialIconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
    </svg>
  );
}

function TwitterIcon({ className }: SocialIconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.9 2.25h3.68l-8.04 9.19L24 21.75h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 2.25h7.59l5.24 6.93 6.07-6.93Zm-1.29 17.69h2.04L6.48 3.97H4.29l13.32 15.97Z" />
    </svg>
  );
}

function LinkedinIcon({ className }: SocialIconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.58c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.68H9.35V8.99h3.41v1.56h.05c.48-.9 1.64-1.85 3.36-1.85 3.59 0 4.26 2.37 4.26 5.45v6.3ZM5.34 7.42a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.03H3.56V8.99h3.56v11.46ZM22.23 0H1.76C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.76 24h20.47c.97 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0Z" />
    </svg>
  );
}

export default function Footer() {
  const location = useLocation();

  const navLinks = useMemo(() => [
    { name: 'Home',         path: '/' },
    { name: 'About',        path: '/about' },
    { name: 'Roadmaps',     path: '/roadmap' },
    { name: 'Playground',   path: '/playground' },
    { name: 'Events',       path: '/announcements' },
    { name: 'Achievements', path: '/achievements' },
    { name: 'Team',         path: '/team' },
    { name: 'FAQs',         path: '/faq' },
  ], []);

  return (
    <footer
      className="pt-16 pb-10 relative z-10 overflow-hidden mt-auto"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderTop: '1px solid var(--border-hairline)',
      }}
    >
      <div className="max-w-[1800px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-4 gap-10 mb-12">

          {/* Brand column */}
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <img src={logoSvg}     alt="" className="w-7 h-7 object-contain" aria-hidden="true" />
              <img src={logoTextSvg} alt="404 Society" className="h-3.5 w-auto object-contain" />
            </div>
            <p className="text-sm max-w-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
              Empowering student hackers, researchers, and engineers.
              Defending networks and discovering vulnerabilities at GLA University.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <DiscordIcon  className="w-4 h-4" />, label: 'Discord' },
                { icon: <TwitterIcon  className="w-4 h-4" />, label: 'Twitter / X' },
                { icon: <LinkedinIcon className="w-4 h-4" />, label: 'LinkedIn' },
              ].map(social => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={`404 Society on ${social.label}`}
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-150"
                  style={{
                    border: '1px solid var(--border-hairline)',
                    color: 'var(--text-muted)',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-signal)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation column */}
          <div>
            <h4
              className="section-eyebrow mb-4"
              style={{ color: 'var(--text-muted)' }}
            >
              NAVIGATION
            </h4>
            <ul className="space-y-2.5">
              {navLinks.filter(l => l.path !== location.pathname).slice(0, 6).map(link => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm flex items-center gap-1 group transition-colors duration-150"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h4 className="section-eyebrow mb-4" style={{ color: 'var(--text-muted)' }}>
              CONTACT
            </h4>
            <ul className="space-y-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <li>
                <a
                  href="mailto:hello@404society.gla.ac.in"
                  className="transition-colors duration-150"
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
                >
                  hello@404society.gla.ac.in
                </a>
              </li>
              <li className="leading-relaxed">
                GLA University<br />
                NH-2, Chaumuhan, Mathura,<br />
                UP, India
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex justify-between items-center gap-4"
          style={{ borderTop: '1px solid var(--border-hairline)' }}
        >
          <span className="font-mono text-[11px]" style={{ color: 'var(--text-secondary)' }}>
            &copy; {new Date().getFullYear()} 404 Society, GLA University. All rights reserved.
          </span>
          <div className="flex gap-6 font-mono text-[11px]">
            {['Privacy Policy', 'Terms of Service'].map(item => (
              <a
                key={item}
                href="#"
                className="transition-colors duration-150"
                style={{ color: 'var(--text-muted)' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
