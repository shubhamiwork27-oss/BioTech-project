import { useState } from 'react';

export default function HistoryView({
  history,
  activeScenarioId,
  onLoadScenario,
  onDeleteHistoryItem,
  onReturnToSimulation,
}) {
  const [query, setQuery] = useState('');

  const filtered = history.filter(
    (item) =>
      item.scenario.title.toLowerCase().includes(query.toLowerCase()) ||
      item.scenario.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex-1 px-4 sm:px-6 py-4 max-w-6xl w-full mx-auto flex flex-col gap-4 relative z-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-white m-0">
            Simulation History Log
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5 m-0">
            Local browser session memory — reload any past biological simulation into the HUD.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter simulations..."
            className="bg-slate-900/80 border border-sky-400/25 rounded-full px-3.5 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400"
          />
          <button
            type="button"
            onClick={onReturnToSimulation}
            className="px-4 py-1.5 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/45 text-cyan-200 text-xs font-medium cursor-pointer"
          >
            ← Back to HUD
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="hud-panel p-8 text-center text-slate-400 text-sm">
          No matching simulation runs found. Try running a new scenario from the Simulation tab.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filtered.map((entry) => {
            const peak = entry.scenario.keyframes[2];
            const isCurrent = entry.scenario.id === activeScenarioId;
            return (
              <div
                key={entry.runId}
                className={`hud-panel p-4 flex flex-col justify-between gap-3 ${
                  isCurrent ? 'hud-panel-active' : 'hud-panel-interactive'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-500/15 border border-sky-400/30 text-cyan-300 font-semibold">
                      {entry.scenario.category}
                    </span>
                    <span className="text-[11px] text-slate-400 font-tabular">
                      {entry.timestamp}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold text-white mt-2 mb-1">
                    {entry.scenario.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 m-0">
                    {entry.scenario.insight}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-sky-400/15">
                  <div className="flex items-center gap-3 text-xs font-tabular text-slate-200">
                    <span>Peak {peak.hr} BPM</span>
                    <span>•</span>
                    <span>{peak.temp.toFixed(1)}°C</span>
                    <span>•</span>
                    <span className="text-amber-300">{peak.adrenaline.toFixed(1)}x ADR</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {history.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onDeleteHistoryItem(entry.runId)}
                        className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-rose-500/20 border border-slate-700 hover:border-rose-400/40 text-slate-300 hover:text-rose-200 text-xs cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onLoadScenario(entry.scenario)}
                      className="px-3 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/35 border border-cyan-400/45 text-cyan-200 text-xs font-medium cursor-pointer"
                    >
                      {isCurrent ? 'Active' : 'Load Run'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
