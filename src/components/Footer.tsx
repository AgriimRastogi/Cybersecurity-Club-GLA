import { Shield } from 'lucide-react';

type SocialIconProps = {
  className?: string;
};

function GithubIcon({ className }: SocialIconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.93.57.1.78-.25.78-.55v-2.14c-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18A10.98 10.98 0 0 1 12 6.08c.98 0 1.96.13 2.88.38 2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.42-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.13v3.18c0 .3.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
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
  return (
    <footer id="contact" className="py-12 border-t border-white/5 bg-[#030303] relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary" />
            <span className="text-lg font-bold tracking-wider text-text-main">
              CYBER<span className="text-primary">CLUB</span>
            </span>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-text-muted">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-4">
            <a href="#" aria-label="GitHub" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-text-muted hover:text-white hover:border-white/20 transition-all">
              <GithubIcon className="w-5 h-5" />
            </a>
            <a href="#" aria-label="Twitter" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-text-muted hover:text-[#1DA1F2] hover:border-[#1DA1F2]/30 transition-all">
              <TwitterIcon className="w-5 h-5" />
            </a>
            <a href="#" aria-label="LinkedIn" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-text-muted hover:text-[#0077b5] hover:border-[#0077b5]/30 transition-all">
              <LinkedinIcon className="w-5 h-5" />
            </a>
          </div>
          
        </div>
        
        <div className="mt-8 text-center text-sm text-text-muted/50 font-light">
          &copy; {new Date().getFullYear()} University Cyber Club. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
