import { PHASES } from '../data/simulationEngine';

export default function InsightsView({ scenario, telemetry, profile, onReturnToSimulation }) {
  const kfs = scenario.keyframes;
  const autonomicScore = Math.min(99, Math.max(12, Math.round((telemetry.adrenaline / 4.5) * 100)));

  return (
    <div className="flex-1 px-4 sm:px-6 py-4 max-w-6xl w-full mx-auto flex flex-col gap-4 relative z-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-white m-0">
            Physiological Insights & Cascade Matrix
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5 m-0">
            Phase-by-phase breakdown for{' '}
            <span className="text-cyan-300 font-medium">{scenario.title}</span> ({profile.age}y{' '}
            {profile.sex}, {profile.fitness})
          </p>
        </div>
        <button
          type="button"
          onClick={onReturnToSimulation}
          className="px-4 py-1.5 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/45 text-cyan-200 text-xs font-medium cursor-pointer"
        >
          ← Back to Hologram HUD
        </button>
      </div>

      {/* Top AI Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="hud-panel p-4">
          <div className="text-xs text-slate-400 uppercase tracking-wider">Primary Takeaway</div>
          <p className="text-sm text-slate-100 leading-relaxed mt-2 mb-0">{scenario.insight}</p>
        </div>

        <div className="hud-panel p-4">
          <div className="text-xs text-slate-400 uppercase tracking-wider">
            Autonomic Drive Balance
          </div>
          <div className="flex items-baseline justify-between mt-2">
            <span className="font-display text-2xl font-bold text-amber-300 font-tabular">
              {autonomicScore}% Sympathetic
            </span>
            <span className="text-xs text-cyan-300 font-tabular">
              {100 - autonomicScore}% Parasympathetic
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-cyan-500/25 overflow-hidden mt-3 flex">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-rose-500"
              style={{ width: `${autonomicScore}%` }}
            />
          </div>
        </div>

        <div className="hud-panel p-4">
          <div className="text-xs text-slate-400 uppercase tracking-wider">
            Endocrine Triad (Current)
          </div>
          <div className="grid grid-cols-3 gap-2 mt-2.5 text-center">
            <div className="rounded-lg bg-slate-900/70 p-2 border border-amber-400/25">
              <div className="text-[10px] text-slate-400">Adrenaline</div>
              <div className="font-display text-base font-bold text-amber-300 font-tabular">
                {telemetry.adrenaline}x
              </div>
            </div>
            <div className="rounded-lg bg-slate-900/70 p-2 border border-pink-400/25">
              <div className="text-[10px] text-slate-400">Cortisol</div>
              <div className="font-display text-base font-bold text-pink-300 font-tabular">
                {telemetry.cortisol}x
              </div>
            </div>
            <div className="rounded-lg bg-slate-900/70 p-2 border border-cyan-400/25">
              <div className="text-[10px] text-slate-400">Dopamine</div>
              <div className="font-display text-base font-bold text-cyan-300 font-tabular">
                {telemetry.dopamine}x
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Phase Trajectory Table */}
      <div className="hud-panel p-4 overflow-x-auto">
        <h2 className="font-display text-base font-semibold text-white mb-3 mt-0">
          4-Phase Physiological Trajectory
        </h2>
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-sky-400/20 text-slate-400">
              <th className="py-2 pr-4 font-medium">Phase</th>
              <th className="py-2 px-3 font-medium">Heart Rate</th>
              <th className="py-2 px-3 font-medium">Blood Pressure</th>
              <th className="py-2 px-3 font-medium">Respiration</th>
              <th className="py-2 px-3 font-medium">Core Temp</th>
              <th className="py-2 px-3 font-medium">Adrenaline</th>
              <th className="py-2 pl-3 font-medium">Focus / Stress</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sky-400/10 font-tabular">
            {PHASES.map((phase, idx) => {
              const row = kfs[idx];
              const isCurrent = telemetry.activePhaseId === phase.id;
              return (
                <tr
                  key={phase.id}
                  className={isCurrent ? 'bg-cyan-500/10 text-white' : 'text-slate-300'}
                >
                  <td className="py-2.5 pr-4 font-semibold">
                    <span className="inline-flex items-center gap-2">
                      {isCurrent && (
                        <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
                      )}
                      {phase.label}
                    </span>
                  </td>
                  <td className="py-2.5 px-3">{row.hr} BPM</td>
                  <td className="py-2.5 px-3">
                    {row.sbp}/{row.dbp} mmHg
                  </td>
                  <td className="py-2.5 px-3">{row.resp} /min</td>
                  <td className="py-2.5 px-3">{row.temp.toFixed(1)}°C</td>
                  <td className="py-2.5 px-3 text-amber-300">{row.adrenaline.toFixed(1)}x</td>
                  <td className="py-2.5 pl-3">
                    {row.focus}% / {row.stress}%
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
