export default function Loader() {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-[60vh] gap-4"
      role="status"
      aria-label="Loading module…"
    >
      <div
        className="font-mono text-sm flex items-center gap-2"
        style={{ color: 'var(--text-secondary)' }}
      >
        <span>LOADING_MODULE</span>
        <span className="terminal-cursor" aria-hidden="true" />
      </div>
      <p className="sr-only">Loading…</p>
    </div>
  );
}
