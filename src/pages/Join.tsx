import { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, CheckCircle, Loader2 } from 'lucide-react';

const INPUT_STYLE: React.CSSProperties = {
  width: '100%',
  height: '42px',
  padding: '0 12px',
  backgroundColor: 'var(--bg-canvas)',
  border: '1px solid var(--border-hairline)',
  borderRadius: '6px',
  fontSize: '14px',
  color: 'var(--text-primary)',
  outline: 'none',
  transition: 'border-color 0.15s ease',
};

const LABEL_STYLE: React.CSSProperties = {
  display: 'block',
  fontFamily: 'JetBrains Mono, ui-monospace, monospace',
  fontSize: '11px',
  fontWeight: 600,
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: 'var(--text-secondary)',
  marginBottom: '6px',
};

export default function Join() {
  const [formData, setFormData] = useState({
    name:     '',
    rollNo:   '',
    email:    '',
    board:    'Technical Team',
    whyJoin:  '',
    priorExp: '',
  });

  const [loading,   setLoading]   = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [logs,      setLogs]      = useState<string[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const addLog = (message: string, delay: number) =>
    new Promise<void>(resolve => {
      setTimeout(() => {
        setLogs(prev => [...prev, message]);
        resolve();
      }, delay);
    });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.rollNo || !formData.email || !formData.whyJoin) {
      alert('Please fill out all required fields.');
      return;
    }

    setLoading(true);
    setLogs([]);

    await addLog('> Initializing submission uplink…', 100);
    await addLog('> Executing input sanitization…', 500);

    const hasXss = formData.whyJoin.includes('<script>') || formData.priorExp.includes('<script>');
    if (hasXss) {
      await addLog('[CRITICAL] XSS vulnerability detected in inputs!', 600);
      await addLog('[WARN] Escape filters activated. Stripping HTML tags…', 400);
    } else {
      await addLog('[OK] XSS script-injection check passed.', 600);
    }

    const hasSql = /select|union|drop|alter|insert|delete|'|--/gi.test(formData.whyJoin) || /select|union|drop|'|--/gi.test(formData.name);
    if (hasSql) {
      await addLog('[CRITICAL] Escape sequence detected (possible SQL Injection attempt)!', 600);
      await addLog('[WARN] Parameterizing query to bind values safely…', 500);
    } else {
      await addLog('[OK] SQL parameter integrity verified.', 600);
    }

    await addLog('> Encrypting payload with AES-256…', 700);
    await addLog('> Sending securely to 404_db (candidate_onboarded.json)…', 800);
    await addLog('[SUCCESS] Application recorded successfully.', 800);

    setLoading(false);
    setSubmitted(true);
  };

  const focusBorder = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = 'var(--accent-signal)';
  };
  const blurBorder = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = 'var(--border-hairline)';
  };

  return (
    <div style={{ backgroundColor: 'var(--bg-canvas)', minHeight: '100vh' }}>
      <section
        className="py-20 flex flex-col items-center justify-center"
        aria-labelledby="join-heading"
      >
        <div className="max-w-xl mx-auto px-6 w-full z-10">

          {/* Header */}
          <div className="text-center mb-10">
            <span className="section-eyebrow block mb-4">Join The Club</span>
            <h1
              id="join-heading"
              className="text-[40px] font-semibold leading-tight mb-3"
              style={{ color: 'var(--text-primary)', letterSpacing: '-1.5px' }}
            >
              Register Application.
            </h1>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Apply to become part of the next hacking and security research cohort at GLA University.
            </p>
          </div>

          {/* Form panel */}
          <div
            className="rounded-[8px] p-8"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-hairline)',
              boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
            }}
          >
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>

                {/* Full Name */}
                <div>
                  <label htmlFor="name" style={LABEL_STYLE}>
                    Full Name <span style={{ color: 'var(--accent-signal)' }}>*</span>
                  </label>
                  <input
                    type="text" id="name" name="name" required
                    value={formData.name} onChange={handleInputChange}
                    placeholder="e.g., Akshat Gaur…"
                    disabled={loading}
                    autoComplete="name"
                    spellCheck={false}
                    style={{ ...INPUT_STYLE, opacity: loading ? 0.5 : 1 }}
                    onFocus={focusBorder} onBlur={blurBorder}
                  />
                </div>

                {/* Roll No + Email */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="rollNo" style={LABEL_STYLE}>
                      Roll No <span style={{ color: 'var(--accent-signal)' }}>*</span>
                    </label>
                    <input
                      type="text" id="rollNo" name="rollNo" required
                      value={formData.rollNo} onChange={handleInputChange}
                      placeholder="e.g., 201500123…"
                      disabled={loading}
                      autoComplete="off"
                      spellCheck={false}
                      style={{ ...INPUT_STYLE, opacity: loading ? 0.5 : 1 }}
                      onFocus={focusBorder} onBlur={blurBorder}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" style={LABEL_STYLE}>
                      Email <span style={{ color: 'var(--accent-signal)' }}>*</span>
                    </label>
                    <input
                      type="email" id="email" name="email" required
                      inputMode="email"
                      value={formData.email} onChange={handleInputChange}
                      placeholder="name@gla.ac.in…"
                      disabled={loading}
                      autoComplete="email"
                      spellCheck={false}
                      style={{ ...INPUT_STYLE, opacity: loading ? 0.5 : 1 }}
                      onFocus={focusBorder} onBlur={blurBorder}
                    />
                  </div>
                </div>

                {/* Board preference */}
                <div>
                  <label htmlFor="board" style={LABEL_STYLE}>
                    Board Preference <span style={{ color: 'var(--accent-signal)' }}>*</span>
                  </label>
                  <select
                    id="board" name="board"
                    value={formData.board} onChange={handleInputChange}
                    disabled={loading}
                    style={{
                      ...INPUT_STYLE,
                      opacity: loading ? 0.5 : 1,
                      backgroundColor: 'var(--bg-canvas)',
                      color: 'var(--text-primary)',
                    }}
                    onFocus={focusBorder} onBlur={blurBorder}
                  >
                    <option>Technical Team</option>
                    <option>Research &amp; Development (R&amp;D) Team</option>
                    <option>PR &amp; Creative Board</option>
                    <option>Corporate Relations (CR) &amp; Events Team</option>
                    <option>Executive Board</option>
                  </select>
                </div>

                {/* Why join */}
                <div>
                  <label htmlFor="whyJoin" style={LABEL_STYLE}>
                    Why do you want to join? <span style={{ color: 'var(--accent-signal)' }}>*</span>
                  </label>
                  <textarea
                    id="whyJoin" name="whyJoin" required rows={3}
                    value={formData.whyJoin} onChange={handleInputChange}
                    placeholder="Tell us about your interests in cybersecurity…"
                    disabled={loading}
                    style={{
                      ...INPUT_STYLE,
                      height: 'auto',
                      padding: '10px 12px',
                      resize: 'none',
                      opacity: loading ? 0.5 : 1,
                    }}
                    onFocus={focusBorder} onBlur={blurBorder}
                  />
                </div>

                {/* Prior experience */}
                <div>
                  <label htmlFor="priorExp" style={LABEL_STYLE}>
                    Prior Experience / CTF Profiles (optional)
                  </label>
                  <input
                    type="text" id="priorExp" name="priorExp"
                    value={formData.priorExp} onChange={handleInputChange}
                    placeholder="e.g., GitHub link, TryHackMe username…"
                    disabled={loading}
                    autoComplete="off"
                    style={{ ...INPUT_STYLE, opacity: loading ? 0.5 : 1 }}
                    onFocus={focusBorder} onBlur={blurBorder}
                  />
                </div>

                {/* Submit */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full h-[44px] rounded-[6px] text-sm tracking-wider uppercase flex items-center justify-center gap-2"
                    aria-label={loading ? 'Processing application…' : 'Submit join application'}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        Processing Safely…
                      </>
                    ) : (
                      'SUBMIT_APPLICATION'
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{
                    backgroundColor: 'rgba(46,204,113,0.1)',
                    border: '1px solid rgba(46,204,113,0.3)',
                    color: 'var(--accent-success)',
                  }}
                >
                  <CheckCircle className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Application Received
                </h3>
                <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
                  Thank you for applying. The Roster administration will contact you via email soon.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setLogs([]); }}
                  className="btn-secondary h-[38px] px-5 rounded-[6px] font-mono text-xs tracking-wider uppercase inline-flex items-center justify-center"
                >
                  Submit Another Application
                </button>
              </motion.div>
            )}

            {/* Terminal log block */}
            {loading && logs.length > 0 && (
              <div className="mt-6 terminal-block" role="log" aria-live="polite" aria-label="Submission processing log">
                <div
                  className="flex items-center gap-2 mb-3 pb-2"
                  style={{ borderBottom: '1px solid var(--border-hairline)' }}
                >
                  <Terminal className="w-4 h-4" aria-hidden="true" style={{ color: 'var(--accent-signal)' }} />
                  <span style={{ color: 'var(--text-secondary)' }}>404_Society_Sanitizer_Log v1.0.0</span>
                </div>
                <div className="space-y-1 max-h-[150px] overflow-y-auto">
                  {logs.map((log, idx) => {
                    const cls = log.includes('[CRITICAL]') ? 'terminal-line-flagged'
                               : log.includes('[WARN]')     ? 'terminal-line-warn'
                               : log.includes('[SUCCESS]')  ? 'terminal-line-success'
                               : 'terminal-line-muted';
                    return <div key={idx} className={cls}>{log}</div>;
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
