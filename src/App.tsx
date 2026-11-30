export function App() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-slate-950 text-slate-100">
      <section className="max-w-xl w-full rounded-xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl">
        <p className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-3">
          Imported Repository Shell
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-white mb-4">
          DELTA-TRADE-BOT-IIT-BOMBAY
        </h1>
        <p className="text-sm leading-relaxed text-slate-300 mb-6">
          The imported GitHub repository{' '}
          <code className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 font-mono text-xs">
            maharghyasamanta/DELTA-TRADE-BOT-IIT-BOMBAY
          </code>{' '}
          contained only <code className="font-mono text-xs text-slate-200">README.md</code> with no
          application source code or dependency manifest.
        </p>
        <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-4 text-xs font-mono text-slate-400 space-y-1.5">
          <div>README.md: # DELTA-TRADE-BOT-IIT-BOMBAY</div>
          <div>Runtime: Vite + React + TypeScript (0.0.0.0:3000)</div>
        </div>
        <p className="mt-6 text-xs text-slate-400">
          Push your bot source files to the repository and re-import, or describe the trading bot
          architecture you would like built here.
        </p>
      </section>
    </main>
  );
}

export default App;
