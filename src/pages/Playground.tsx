import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ShieldCheck, Key, Lock, AlertTriangle, HelpCircle } from 'lucide-react';

type Challenge = 'sqli' | 'xss' | 'crypto' | 'password' | 'cmd' | 'client' | 'traversal' | 'jwt';

const DIFFICULTY_BADGE: Record<Challenge, { label: string; colorClass: string }> = {
  sqli:      { label: 'EASY', colorClass: 'badge badge-success' },
  xss:       { label: 'MED',  colorClass: 'badge badge-warn' },
  crypto:    { label: 'MED',  colorClass: 'badge badge-warn' },
  password:  { label: 'EASY', colorClass: 'badge badge-success' },
  cmd:       { label: 'MED',  colorClass: 'badge badge-warn' },
  client:    { label: 'EASY', colorClass: 'badge badge-success' },
  traversal: { label: 'MED',  colorClass: 'badge badge-warn' },
  jwt:       { label: 'HARD', colorClass: 'badge badge-signal' },
};

// Glitch success capture: fires ONLY on flag-capture success
function GlitchCapture({ flag, onReset }: { flag: string; onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-center py-10"
    >
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5 text-2xl font-bold"
        style={{
          backgroundColor: 'rgba(46,204,113,0.1)',
          border: '1px solid rgba(46,204,113,0.3)',
          color: 'var(--accent-success)',
          boxShadow: '0 0 24px rgba(46,204,113,0.3)',
        }}
      >
        ✓
      </div>

      <h4
        className="glitch-container text-xl font-semibold mb-2"
        data-text="FLAG CAPTURED"
        style={{ color: 'var(--text-primary)' }}
        aria-label="Flag Captured"
      >
        FLAG CAPTURED
      </h4>

      <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
        Exploitation successful. You unlocked the flag for this challenge.
      </p>

      <div
        className="inline-flex items-center justify-between gap-6 px-5 py-3 rounded-[6px] font-mono text-sm mb-8"
        style={{
          backgroundColor: 'rgba(46,204,113,0.08)',
          border: '1px solid rgba(46,204,113,0.25)',
          color: 'var(--accent-success)',
        }}
      >
        <span style={{ color: 'var(--text-muted)' }}>FLAG:</span>
        <span className="font-semibold select-all">{flag}</span>
      </div>

      <button
        onClick={onReset}
        className="btn-secondary h-[36px] px-5 rounded-[6px] font-mono text-xs cursor-pointer"
      >
        TRY_AGAIN
      </button>
    </motion.div>
  );
}

const MONO_INPUT: React.CSSProperties = {
  width: '100%',
  height: '40px',
  padding: '0 12px',
  backgroundColor: 'var(--bg-canvas)',
  border: '1px solid var(--border-hairline)',
  borderRadius: '6px',
  fontSize: '13px',
  fontFamily: 'JetBrains Mono, ui-monospace, monospace',
  color: 'var(--text-primary)',
  outline: 'none',
};

export default function Playground() {
  const [activeChallenge, setActiveChallenge] = useState<Challenge>('sqli');
  const [hintsOpen, setHintsOpen] = useState(false);

  // States
  const [sqliInput, setSqliInput] = useState('');
  const [sqliSuccess, setSqliSuccess] = useState(false);

  const [xssInput, setXssInput] = useState('');
  const [xssAlert, setXssAlert] = useState<string | null>(null);

  const [cryptoInput, setCryptoInput] = useState('');
  const [cryptoSuccess, setCryptoSuccess] = useState(false);

  const [passwordInput, setPasswordInput] = useState('');
  const [passFeedback, setPassFeedback] = useState({
    time: '—', strength: 'Very Weak',
    color: 'var(--accent-signal)', barWidth: '5%',
  });

  const [cmdInput, setCmdInput] = useState('');
  const [cmdOutput, setCmdOutput] = useState('');
  const [cmdSuccess, setCmdSuccess] = useState(false);

  const [clientPrice, setClientPrice] = useState('499.00');
  const [isPriceUnlocked, setIsPriceUnlocked] = useState(false);
  const [clientSuccess, setClientSuccess] = useState(false);

  const [traversalInput, setTraversalInput] = useState('');
  const [traversalOutput, setTraversalOutput] = useState('');
  const [traversalSuccess, setTraversalSuccess] = useState(false);

  const [jwtHeader, setJwtHeader] = useState('{\n  "alg": "HS256",\n  "typ": "JWT"\n}');
  const [jwtPayload, setJwtPayload] = useState('{\n  "username": "guest_user",\n  "role": "guest"\n}');
  const [jwtSignature, setJwtSignature] = useState('xoxoxo_signature_data');
  const [jwtSuccess, setJwtSuccess] = useState(false);

  // SQLi
  const handleSqliSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const c = sqliInput.toLowerCase().replace(/\s+/g, '');
    const bypass = c.includes("'or'1'='1") || c.includes("'or1=1") || c.includes('"or"1=\'1\'');
    if (bypass) setSqliSuccess(true);
    else alert('Authentication Failed: Invalid credentials.');
  };

  // XSS
  const handleXssSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lower = xssInput.toLowerCase();
    if (lower.includes('<script>') || lower.includes('onerror=') || lower.includes('onload=')) {
      setXssAlert(`Alert Executed: Reflected script ran inside sandbox!\nFlag Revealed: FLAG{xss_reflected_exploit_gla}`);
    } else {
      alert('Message posted normally, but no script was executed.');
    }
  };

  // Crypto
  const handleCryptoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cryptoInput.trim().toUpperCase() === 'FLAG{C1PHER_MASTER_GLA}') setCryptoSuccess(true);
    else alert('Incorrect flag. Try decoding the cipher string!');
  };

  // Password Entropy
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setPasswordInput(val);
    if (!val) {
      setPassFeedback({ time: '—', strength: 'Very Weak', color: 'var(--accent-signal)', barWidth: '5%' });
      return;
    }
    let score = 0;
    if (val.length >= 8)  score++;
    if (val.length >= 12) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[a-z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;
    if (/password|akshat|gla/i.test(val)) score = Math.max(0, score - 2);

    const levels = [
      { strength: 'Very Weak', time: '0.001 seconds (instant)',   color: 'var(--accent-signal)', barWidth: '10%' },
      { strength: 'Weak',      time: '2 minutes',                 color: 'var(--accent-signal)', barWidth: '25%' },
      { strength: 'Medium',    time: '4 days',                    color: 'var(--accent-warn)',   barWidth: '50%' },
      { strength: 'Strong',    time: '8 months',                  color: 'var(--accent-success)', barWidth: '75%' },
      { strength: 'Excellent', time: '10,000+ years',             color: 'var(--accent-success)', barWidth: '100%' },
    ];
    const idx = Math.min(score <= 1 ? 0 : score - 1, 4);
    setPassFeedback(levels[idx]);
  };

  // Command Injection
  const handleCmdSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = cmdInput.trim();
    if (!clean) return;

    if (clean.includes(';') || clean.includes('&') || clean.includes('|')) {
      if (clean.toLowerCase().includes('cat') && (clean.toLowerCase().includes('flag') || clean.toLowerCase().includes('secret'))) {
        setCmdOutput(`ping: unknown host ${clean.split(/[;&|]/)[0]}\n\n[EXECUTION SUCCESS]\nContents of flag.txt:\nFLAG{cmd_injection_root_access_gla}`);
        setCmdSuccess(true);
      } else {
        setCmdOutput(`ping: unknown host ${clean.split(/[;&|]/)[0]}\nsh: command not found or permission denied.`);
      }
    } else {
      setCmdOutput(`PING ${clean} (127.0.0.1) 56(84) bytes of data.\n64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=0.04 ms\n--- ${clean} ping statistics ---\n1 packets transmitted, 1 received, 0% packet loss.`);
    }
  };

  // Client Side Validation
  const handleClientCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = parseFloat(clientPrice);
    if (numericPrice <= 0) {
      setClientSuccess(true);
    } else {
      alert(`Checkout failed: Amount $${clientPrice} charged. Payment declined or pending.`);
    }
  };

  // Path Traversal
  const handleTraversalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = traversalInput.trim().toLowerCase();
    if (clean.includes('../') && (clean.includes('passwd') || clean.includes('flag'))) {
      setTraversalOutput(`[SUCCESS] File accessed: ${traversalInput}\n\nroot:x:0:0:root:/root:/bin/bash\nbin:x:1:1:bin:/bin:/sbin/nologin\nflag:x:99:99:FLAG{path_traversal_escaped_sandbox}:/var/flag\nguest:x:1000:1000::/home/guest:/bin/sh`);
      setTraversalSuccess(true);
    } else {
      setTraversalOutput(`[ERROR] File not found or access denied in sandbox directory: /var/www/html/public/avatars/${traversalInput}`);
    }
  };

  // JWT Forge
  const handleJwtSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const headerObj = JSON.parse(jwtHeader);
      const payloadObj = JSON.parse(jwtPayload);

      const algNone = headerObj.alg && headerObj.alg.toLowerCase() === 'none';
      const roleAdmin = payloadObj.role && payloadObj.role.toLowerCase() === 'admin';

      if (algNone && roleAdmin) {
        setJwtSuccess(true);
      } else {
        alert('Invalid JWT payload configuration. Decryption failed: user is not admin or signature mismatch.');
      }
    } catch (err) {
      alert('Error: JSON parsing failed in Header or Payload fields.');
    }
  };

  const challenges = [
    { id: 'sqli',      name: 'SQL Injection Lab',  icon: <Terminal className="w-4 h-4" /> },
    { id: 'xss',       name: 'XSS Sandbox',        icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'crypto',    name: 'Crypto Decoder',     icon: <Key className="w-4 h-4" /> },
    { id: 'password',  name: 'Entropy Meter',      icon: <Lock className="w-4 h-4" /> },
    { id: 'cmd',       name: 'Command Injection',  icon: <Terminal className="w-4 h-4" /> },
    { id: 'client',    name: 'Client-Side Bypass', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'traversal', name: 'Path Traversal',     icon: <Key className="w-4 h-4" /> },
    { id: 'jwt',       name: 'JWT Forge Lab',      icon: <Lock className="w-4 h-4" /> },
  ] as const;

  const hints: Record<Challenge, string> = {
    sqli:      "Try placing `' OR '1'='1` or `' OR 1=1 --` into the username field to bypass the SQL authentication logic.",
    xss:       "Inject a script: `<script>alert('hack')</script>` or `<img src=x onerror=alert(1)>` to trigger execution.",
    crypto:    "The cipher uses ROT13 (shift 13). Translate `SYN{p1cure_znfgre_tyn}` to find the flag.",
    password:  "Avoid name tokens. Create a long password combining symbols, capitals, and numbers (e.g. `c0d3_s3cur3_gla_2026!`).",
    cmd:       "Simulate parameter joining. Put `; cat flag.txt` or `& cat flag.txt` after a host IP to execute OS commands.",
    client:    "Click the Unlock button next to the input to make the checkout price editable, set it to `0.00`, and click Checkout.",
    traversal: "Escape directory bounds. Use relative paths like `../../etc/passwd` to read the system file payload.",
    jwt:       "Set Header algorithm `\"alg\": \"none\"` and Payload role `\"role\": \"admin\"`, and click Forge Token.",
  };

  return (
    <div style={{ backgroundColor: 'var(--bg-canvas)', minHeight: '100vh' }}>
      <div className="max-w-[1800px] mx-auto px-6 py-16">

        {/* Header */}
        <div className="flex items-end justify-between mb-12 gap-6">
          <div>
            <span className="section-eyebrow block mb-3">Cyber Lab</span>
            <h1
              className="text-[44px] font-semibold leading-tight mb-2"
              style={{ color: 'var(--text-primary)', letterSpacing: '-2px' }}
            >
              Cybersecurity Playground
            </h1>
            <p className="text-sm leading-relaxed max-w-xl" style={{ color: 'var(--text-secondary)' }}>
              Welcome to the 404 Society sandbox. Test security principles and find hidden flags in these interactive hacking labs.
            </p>
          </div>
          <button
            onClick={() => setHintsOpen(!hintsOpen)}
            className="btn-secondary h-[40px] px-5 rounded-[6px] font-mono text-xs flex items-center gap-2 shrink-0 cursor-pointer"
            aria-expanded={hintsOpen}
            aria-controls="hints-panel"
          >
            <HelpCircle className="w-4 h-4" aria-hidden="true" />
            {hintsOpen ? 'HIDE_HINTS' : 'SHOW_HINTS'}
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">

          {/* Sidebar: challenge selector */}
          <div className="lg:col-span-3 space-y-2">
            <nav aria-label="Challenge selection">
              {challenges.map(item => {
                const active = activeChallenge === item.id;
                const diff   = DIFFICULTY_BADGE[item.id];
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveChallenge(item.id);
                      setXssAlert(null);
                    }}
                    className="w-full flex items-center gap-3 p-4 rounded-[8px] text-left text-sm font-semibold transition-all duration-150 outline-none mb-2 cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--bg-surface-raised)' : 'var(--bg-surface)',
                      border: active ? '1px solid var(--accent-signal)' : '1px solid var(--border-hairline)',
                      color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                    }}
                    aria-pressed={active}
                  >
                    <span style={{ color: active ? 'var(--accent-signal)' : 'var(--text-muted)' }}>
                      {item.icon}
                    </span>
                    <span className="flex-1 text-xs font-mono">{item.name}</span>
                    <span className={diff.colorClass} style={{ fontSize: '9px', padding: '1px 6px' }}>
                      {diff.label}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Hint drawer */}
            <AnimatePresence>
              {hintsOpen && (
                <motion.div
                  id="hints-panel"
                  role="region"
                  aria-label="Challenge hints"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden rounded-[8px] p-5 text-xs leading-relaxed mt-2"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    border: '1px solid var(--border-hairline)',
                  }}
                >
                  <h4 className="font-mono font-semibold mb-2 flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" style={{ color: 'var(--accent-signal)' }} />
                    Intel Guide
                  </h4>
                  <p style={{ color: 'var(--text-secondary)' }}>{hints[activeChallenge]}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Workstation */}
          <div className="lg:col-span-9">
            <div
              className="rounded-[8px] p-8 min-h-[420px]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-hairline)',
              }}
            >

              {/* ── SQL Injection ── */}
              {activeChallenge === 'sqli' && (
                <div>
                  <div className="mb-6 pb-4" style={{ borderBottom: '1px solid var(--border-hairline)' }}>
                    <h3 className="text-xl font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>SQL Injection (SQLi) Bypass</h3>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Mission: Log into the administrator dashboard without knowing the credentials.</p>
                  </div>

                  {!sqliSuccess ? (
                    <div className="grid grid-cols-12 gap-8 items-start">
                      <form onSubmit={handleSqliSubmit} className="col-span-6 space-y-4">
                        <div>
                          <label htmlFor="sqli-username" className="section-eyebrow block mb-1.5">Username</label>
                          <input
                            id="sqli-username" type="text"
                            value={sqliInput} onChange={e => setSqliInput(e.target.value)}
                            placeholder="admin' OR '1'='1"
                            style={MONO_INPUT}
                            onFocus={e => (e.currentTarget.style.borderColor = 'var(--accent-signal)')}
                            onBlur={e  => (e.currentTarget.style.borderColor = 'var(--border-hairline)')}
                          />
                        </div>
                        <div>
                          <label htmlFor="sqli-password" className="section-eyebrow block mb-1.5">Password</label>
                          <input
                            id="sqli-password" type="password" disabled
                            placeholder="••••••••••••••"
                            style={{ ...MONO_INPUT, opacity: 0.5 }}
                          />
                        </div>
                        <button type="submit" className="btn-primary w-full h-[40px] rounded-[6px] font-mono text-xs tracking-wider uppercase cursor-pointer">
                          LOG_IN
                        </button>
                      </form>

                      {/* Query preview */}
                      <div className="col-span-6 terminal-block text-[12px]">
                        <p className="section-eyebrow mb-3" style={{ borderBottom: '1px solid var(--border-hairline)', paddingBottom: '8px' }}>
                          Database Query Output
                        </p>
                        <pre className="leading-relaxed whitespace-pre-wrap">
                          <span style={{ color: 'var(--text-secondary)' }}>{'SELECT * FROM users \nWHERE username = '}</span>
                          <span style={{ color: 'var(--accent-signal)', fontWeight: 600 }}>{`'${sqliInput || 'INPUT'}'`}</span>
                          <span style={{ color: 'var(--text-secondary)' }}>{' \nAND password = '}</span>
                          <span style={{ color: 'var(--accent-success)' }}>{'\'MD5(hash)\''}</span>
                          <span style={{ color: 'var(--text-secondary)' }}>{';'}</span>
                        </pre>
                        {sqliInput && (
                          <p className="mt-4 pt-3 font-mono text-[10px] terminal-line-warn" style={{ borderTop: '1px solid var(--border-hairline)' }}>
                            {sqliInput.includes("'") ? "[!] Quote detected: Query parameters disrupted." : "[*] Standing query waiting for bypass…"}
                          </p>
                        )}
                      </div>
                    </div>
                  ) : (
                    <GlitchCapture flag="FLAG{sql_bypass_master_gla}" onReset={() => { setSqliSuccess(false); setSqliInput(''); }} />
                  )}
                </div>
              )}

              {/* ── XSS ── */}
              {activeChallenge === 'xss' && (
                <div>
                  <div className="mb-6 pb-4" style={{ borderBottom: '1px solid var(--border-hairline)' }}>
                    <h3 className="text-xl font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>Cross-Site Scripting (XSS) Sandbox</h3>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Mission: Inject a script that executes within the browser window.</p>
                  </div>

                  <div className="grid grid-cols-12 gap-8 items-start">
                    <form onSubmit={handleXssSubmit} className="col-span-6 space-y-4">
                      <div>
                        <label htmlFor="xss-message" className="section-eyebrow block mb-1.5">Post a Message</label>
                        <textarea
                          id="xss-message" rows={3}
                          value={xssInput} onChange={e => setXssInput(e.target.value)}
                          placeholder="<script>alert(1)</script>"
                          style={{ ...MONO_INPUT, height: 'auto', padding: '10px 12px', resize: 'none' }}
                          onFocus={e => (e.currentTarget.style.borderColor = 'var(--accent-signal)')}
                          onBlur={e  => (e.currentTarget.style.borderColor = 'var(--border-hairline)')}
                        />
                      </div>
                      <button type="submit" className="btn-primary w-full h-[40px] rounded-[6px] font-mono text-xs tracking-wider uppercase cursor-pointer">
                        SUBMIT_MESSAGE
                      </button>
                    </form>

                    {/* Live feed preview */}
                    <div className="col-span-6">
                      <div
                        className="rounded-[8px] p-5 h-[180px] overflow-y-auto flex flex-col justify-between"
                        style={{ border: '1px solid var(--border-hairline)', backgroundColor: 'var(--bg-canvas)' }}
                      >
                        <div>
                          <p className="section-eyebrow mb-3 pb-2" style={{ borderBottom: '1px solid var(--border-hairline)' }}>
                            Live Feed (Unsanitized Container)
                          </p>
                          <p className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                            {xssInput || <em style={{ color: 'var(--text-muted)' }}>No messages posted yet.</em>}
                          </p>
                        </div>
                        <p className="font-mono text-[10px] pt-2" style={{ borderTop: '1px solid var(--border-hairline)', color: 'var(--text-muted)' }}>
                          WARNING: Feed container renders input directly without escaping.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* XSS alert modal */}
                  <AnimatePresence>
                    {xssAlert && (
                      <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
                        <motion.div
                          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                          className="absolute inset-0 cursor-pointer"
                          style={{ backgroundColor: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
                          onClick={() => setXssAlert(null)}
                        />
                        <motion.div
                          initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
                          className="relative z-10 rounded-[8px] p-6 max-w-sm w-full"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            border: '1px solid var(--accent-signal)',
                            boxShadow: '0 0 32px rgba(255,31,31,0.2)',
                          }}
                        >
                          <h4 className="font-mono text-sm font-semibold mb-2 flex items-center gap-1.5" style={{ color: 'var(--accent-signal)' }}>
                            <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                            Script Executed
                          </h4>
                          <p className="text-xs leading-relaxed mb-4 whitespace-pre-wrap" style={{ color: 'var(--text-secondary)' }}>
                            {xssAlert}
                          </p>
                          <button
                            onClick={() => { setXssAlert(null); setXssInput(''); }}
                            className="btn-primary w-full h-[32px] rounded-[6px] font-mono text-xs cursor-pointer"
                          >
                            DISMISS_ALERT
                          </button>
                        </motion.div>
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* ── Crypto ── */}
              {activeChallenge === 'crypto' && (
                <div>
                  <div className="mb-6 pb-4" style={{ borderBottom: '1px solid var(--border-hairline)' }}>
                    <h3 className="text-xl font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>Cryptography Decoding</h3>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Mission: Translate the cipher text to capture the flag.</p>
                  </div>

                  {!cryptoSuccess ? (
                    <div className="space-y-6">
                      <div
                        className="p-6 rounded-[8px] text-center font-mono"
                        style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border-hairline)' }}
                      >
                        <span className="section-eyebrow block mb-2">CIPHER DATA (ROT13)</span>
                        <span className="text-2xl font-semibold tracking-wider" style={{ color: 'var(--accent-signal)' }}>
                          SYN&#123;p1cure_znfgre_tyn&#125;
                        </span>
                      </div>

                      <form onSubmit={handleCryptoSubmit} className="max-w-md mx-auto space-y-4">
                        <div>
                          <label htmlFor="crypto-flag" className="section-eyebrow block mb-1.5">Enter Decoded Flag</label>
                          <input
                            id="crypto-flag" type="text"
                            value={cryptoInput} onChange={e => setCryptoInput(e.target.value)}
                            placeholder="FLAG{c1pher_...}"
                            style={MONO_INPUT}
                            onFocus={e => (e.currentTarget.style.borderColor = 'var(--accent-signal)')}
                            onBlur={e  => (e.currentTarget.style.borderColor = 'var(--border-hairline)')}
                          />
                        </div>
                        <button type="submit" className="btn-primary w-full h-[40px] rounded-[6px] font-mono text-xs tracking-wider uppercase cursor-pointer">
                          SUBMIT_FLAG
                        </button>
                      </form>
                    </div>
                  ) : (
                    <GlitchCapture flag="FLAG{c1pher_master_gla}" onReset={() => { setCryptoSuccess(false); setCryptoInput(''); }} />
                  )}
                </div>
              )}

              {/* ── Password Entropy ── */}
              {activeChallenge === 'password' && (
                <div>
                  <div className="mb-6 pb-4" style={{ borderBottom: '1px solid var(--border-hairline)' }}>
                    <h3 className="text-xl font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>Entropy Analyzer &amp; Strength Estimator</h3>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Mission: Investigate how password patterns alter brute-force complexity thresholds.</p>
                  </div>

                  <div className="max-w-md mx-auto space-y-6">
                    <div>
                      <label htmlFor="pw-analyze" className="section-eyebrow block mb-1.5">Input Password to Analyze</label>
                      <input
                        id="pw-analyze" type="text"
                        value={passwordInput} onChange={handlePasswordChange}
                        placeholder="e.g., Akshat@123…"
                        style={MONO_INPUT}
                        onFocus={e => (e.currentTarget.style.borderColor = 'var(--accent-signal)')}
                        onBlur={e  => (e.currentTarget.style.borderColor = 'var(--border-hairline)')}
                      />
                    </div>

                    {/* Strength bar */}
                    <div>
                      <div
                        className="h-1.5 rounded-full mb-1 overflow-hidden"
                        style={{ backgroundColor: 'var(--border-hairline)' }}
                        aria-hidden="true"
                      >
                        <motion.div
                          className="h-full rounded-full transition-all"
                          animate={{ width: passFeedback.barWidth, backgroundColor: passFeedback.color }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                    </div>

                    {/* Metrics */}
                    <div
                      className="rounded-[8px] p-5 font-mono text-xs space-y-3"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        border: '1px solid var(--border-hairline)',
                      }}
                    >
                      <div className="flex justify-between items-center">
                        <span style={{ color: 'var(--text-secondary)' }}>Security Level:</span>
                        <span className="font-semibold" style={{ color: passFeedback.color }}>
                          {passFeedback.strength}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span style={{ color: 'var(--text-secondary)' }}>Brute Force Estimate:</span>
                        <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{passFeedback.time}</span>
                      </div>
                    </div>

                    {passwordInput && passFeedback.strength === 'Excellent' && (
                      <GlitchCapture flag="FLAG{strong_entropy_shield_gla}" onReset={() => setPasswordInput('')} />
                    )}
                  </div>
                </div>
              )}

              {/* ── Command Injection ── */}
              {activeChallenge === 'cmd' && (
                <div>
                  <div className="mb-6 pb-4" style={{ borderBottom: '1px solid var(--border-hairline)' }}>
                    <h3 className="text-xl font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>Command Injection (ping console)</h3>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Mission: Leverage command separators to execute the `cat flag.txt` command on the host.</p>
                  </div>

                  {!cmdSuccess ? (
                    <div className="space-y-6">
                      <form onSubmit={handleCmdSubmit} className="max-w-md mx-auto space-y-4">
                        <div>
                          <label htmlFor="cmd-ip" className="section-eyebrow block mb-1.5">Enter Target IP Address</label>
                          <input
                            id="cmd-ip" type="text"
                            value={cmdInput} onChange={e => setCmdInput(e.target.value)}
                            placeholder="8.8.8.8; cat flag.txt"
                            style={MONO_INPUT}
                            onFocus={e => (e.currentTarget.style.borderColor = 'var(--accent-signal)')}
                            onBlur={e  => (e.currentTarget.style.borderColor = 'var(--border-hairline)')}
                          />
                        </div>
                        <button type="submit" className="btn-primary w-full h-[40px] rounded-[6px] font-mono text-xs tracking-wider uppercase cursor-pointer">
                          RUN_DIAGNOSTICS
                        </button>
                      </form>

                      {cmdOutput && (
                        <div className="terminal-block text-xs font-mono whitespace-pre-wrap">
                          {cmdOutput}
                        </div>
                      )}
                    </div>
                  ) : (
                    <GlitchCapture flag="FLAG{cmd_injection_root_access_gla}" onReset={() => { setCmdSuccess(false); setCmdInput(''); setCmdOutput(''); }} />
                  )}
                </div>
              )}

              {/* ── Client Side Validation Bypass ── */}
              {activeChallenge === 'client' && (
                <div>
                  <div className="mb-6 pb-4" style={{ borderBottom: '1px solid var(--border-hairline)' }}>
                    <h3 className="text-xl font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>Client-Side Parameter Tampering</h3>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Mission: Edit the checkout transaction price values to `$0.00` to purchase the eBook for free.</p>
                  </div>

                  {!clientSuccess ? (
                    <div className="max-w-md mx-auto space-y-6">
                      <div
                        className="p-5 rounded-[8px]"
                        style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border-hairline)' }}
                      >
                        <h4 className="text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>404 Society eBook Store</h4>
                        <p className="text-xs mb-4" style={{ color: 'var(--text-secondary)' }}>Title: Practical Offensive Security and Exploit Engineering</p>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>Price:</span>
                          <input
                            type="text"
                            value={`$${clientPrice}`}
                            disabled={!isPriceUnlocked}
                            onChange={e => setClientPrice(e.target.value.replace('$', ''))}
                            className="w-24 h-8 px-2 rounded font-mono text-sm text-center outline-none"
                            style={{
                              backgroundColor: isPriceUnlocked ? 'var(--bg-surface-raised)' : 'var(--bg-canvas)',
                              border: isPriceUnlocked ? '1px solid var(--accent-signal)' : '1px solid var(--border-hairline)',
                              color: isPriceUnlocked ? 'var(--text-primary)' : 'var(--text-muted)'
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => setIsPriceUnlocked(!isPriceUnlocked)}
                            className="px-3 py-1.5 rounded-[4px] font-mono text-[10px] tracking-wider uppercase cursor-pointer"
                            style={{
                              backgroundColor: isPriceUnlocked ? 'var(--accent-signal-dim)' : 'var(--bg-surface-raised)',
                              color: isPriceUnlocked ? 'var(--accent-signal)' : 'var(--text-secondary)',
                              border: '1px solid var(--border-hairline)'
                            }}
                          >
                            {isPriceUnlocked ? 'LOCK_DOM' : 'UNLOCK_DOM'}
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={handleClientCheckout}
                        className="btn-primary w-full h-[40px] rounded-[6px] font-mono text-xs tracking-wider uppercase cursor-pointer"
                      >
                        PROCEED_TO_CHECKOUT
                      </button>
                    </div>
                  ) : (
                    <GlitchCapture flag="FLAG{client_side_tamper_bypass_gla}" onReset={() => { setClientSuccess(false); setClientPrice('499.00'); setIsPriceUnlocked(false); }} />
                  )}
                </div>
              )}

              {/* ── Path Traversal ── */}
              {activeChallenge === 'traversal' && (
                <div>
                  <div className="mb-6 pb-4" style={{ borderBottom: '1px solid var(--border-hairline)' }}>
                    <h3 className="text-xl font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>Directory/Path Traversal</h3>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Mission: Access file paths outside the public folder context to read the `etc/passwd` configuration file.</p>
                  </div>

                  {!traversalSuccess ? (
                    <div className="space-y-6">
                      <form onSubmit={handleTraversalSubmit} className="max-w-md mx-auto space-y-4">
                        <div>
                          <label htmlFor="traversal-path" className="section-eyebrow block mb-1.5">File Query Parameter</label>
                          <input
                            id="traversal-path" type="text"
                            value={traversalInput} onChange={e => setTraversalInput(e.target.value)}
                            placeholder="../../etc/passwd"
                            style={MONO_INPUT}
                            onFocus={e => (e.currentTarget.style.borderColor = 'var(--accent-signal)')}
                            onBlur={e  => (e.currentTarget.style.borderColor = 'var(--border-hairline)')}
                          />
                        </div>
                        <button type="submit" className="btn-primary w-full h-[40px] rounded-[6px] font-mono text-xs tracking-wider uppercase cursor-pointer">
                          LOAD_IMAGE_FILE
                        </button>
                      </form>

                      {traversalOutput && (
                        <div className="terminal-block text-xs font-mono whitespace-pre-wrap">
                          {traversalOutput}
                        </div>
                      )}
                    </div>
                  ) : (
                    <GlitchCapture flag="FLAG{path_traversal_escaped_sandbox}" onReset={() => { setTraversalSuccess(false); setTraversalInput(''); setTraversalOutput(''); }} />
                  )}
                </div>
              )}

              {/* ── JWT Forge ── */}
              {activeChallenge === 'jwt' && (
                <div>
                  <div className="mb-6 pb-4" style={{ borderBottom: '1px solid var(--border-hairline)' }}>
                    <h3 className="text-xl font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>JSON Web Token (JWT) Signature Forge</h3>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Mission: Forge a valid admin token by editing the signature algorithm to `none` and payload role parameter to `admin`.</p>
                  </div>

                  {!jwtSuccess ? (
                    <div className="grid grid-cols-12 gap-8 items-start">
                      <form onSubmit={handleJwtSubmit} className="col-span-7 space-y-4">
                        <div>
                          <label htmlFor="jwt-header" className="section-eyebrow block mb-1.5">Header (JSON)</label>
                          <textarea
                            id="jwt-header" rows={3}
                            value={jwtHeader} onChange={e => setJwtHeader(e.target.value)}
                            style={{ ...MONO_INPUT, height: 'auto', padding: '10px 12px', resize: 'none' }}
                            onFocus={e => (e.currentTarget.style.borderColor = 'var(--accent-signal)')}
                            onBlur={e  => (e.currentTarget.style.borderColor = 'var(--border-hairline)')}
                          />
                        </div>
                        <div>
                          <label htmlFor="jwt-payload" className="section-eyebrow block mb-1.5">Payload (JSON)</label>
                          <textarea
                            id="jwt-payload" rows={4}
                            value={jwtPayload} onChange={e => setJwtPayload(e.target.value)}
                            style={{ ...MONO_INPUT, height: 'auto', padding: '10px 12px', resize: 'none' }}
                            onFocus={e => (e.currentTarget.style.borderColor = 'var(--accent-signal)')}
                            onBlur={e  => (e.currentTarget.style.borderColor = 'var(--border-hairline)')}
                          />
                        </div>
                        <div>
                          <label htmlFor="jwt-sig" className="section-eyebrow block mb-1.5">Signature (Hex/Base64)</label>
                          <input
                            id="jwt-sig" type="text"
                            value={jwtSignature} onChange={e => setJwtSignature(e.target.value)}
                            style={MONO_INPUT}
                            onFocus={e => (e.currentTarget.style.borderColor = 'var(--accent-signal)')}
                            onBlur={e  => (e.currentTarget.style.borderColor = 'var(--border-hairline)')}
                          />
                        </div>
                        <button type="submit" className="btn-primary w-full h-[40px] rounded-[6px] font-mono text-xs tracking-wider uppercase cursor-pointer">
                          FORGE_JWT_TOKEN
                        </button>
                      </form>

                      {/* Decoded Token State Info */}
                      <div className="col-span-5 terminal-block text-[12px] h-[350px] flex flex-col justify-between">
                        <div>
                          <p className="section-eyebrow mb-3 pb-2" style={{ borderBottom: '1px solid var(--border-hairline)' }}>
                            Server Session State
                          </p>
                          <div className="space-y-2 font-mono text-[11px]">
                            <div>
                              <span style={{ color: 'var(--text-muted)' }}>Token Auth:</span>{' '}
                              <span className="text-yellow-500 font-semibold">[!] Signature Unverified</span>
                            </div>
                            <div>
                              <span style={{ color: 'var(--text-muted)' }}>Active Algorithm:</span>{' '}
                              <span className="text-[#a1a1aa] font-semibold">
                                {(() => {
                                  try { return JSON.parse(jwtHeader).alg || 'UNKNOWN'; } catch { return 'ERROR'; }
                                })()}
                              </span>
                            </div>
                            <div>
                              <span style={{ color: 'var(--text-muted)' }}>Decoded Role:</span>{' '}
                              <span className="text-[#a1a1aa] font-semibold">
                                {(() => {
                                  try { return JSON.parse(jwtPayload).role || 'GUEST'; } catch { return 'ERROR'; }
                                })()}
                              </span>
                            </div>
                          </div>
                        </div>

                        <p className="text-[10px] font-mono leading-relaxed" style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: '8px', color: 'var(--text-muted)' }}>
                          INFO: When Header alg is set to 'none', signature check is bypassed.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <GlitchCapture flag="FLAG{jwt_alg_none_token_forgery}" onReset={() => { setJwtSuccess(false); setJwtHeader('{\n  "alg": "HS256",\n  "typ": "JWT"\n}'); setJwtPayload('{\n  "username": "guest_user",\n  "role": "guest"\n}'); setJwtSignature('xoxoxo_signature_data'); }} />
                  )}
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
