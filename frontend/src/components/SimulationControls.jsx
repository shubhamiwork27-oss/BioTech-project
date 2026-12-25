import { BODY_SYSTEMS } from '../data/simulationEngine';

const SIMULATION_MODES = [
  { id: 'Real-time', desc: '1x physiological cadence' },
  { id: 'Detailed', desc: 'Micro-biomarker telemetry' },
  { id: 'Accelerated', desc: '5x rapid phase sweep' },
  { id: 'Stress Test', desc: 'Peak autonomic load' },
];

export default function SimulationControls({
  activeDrawer,
  setActiveDrawer,
  profile,
  setProfile,
  activeSystems,
  onToggleSystem,
  simulationMode,
  setSimulationMode,
  intensity,
  setIntensity,
  onReset,
}) {
  const toggleDrawer = (id) => {
    setActiveDrawer((prev) => (prev === id ? null : id));
  };

  return (
    <div className="hud-panel p-4 flex flex-col gap-3">
      {/* Panel Header */}
      <div className="flex items-center justify-between border-b border-sky-400/15 pb-2.5">
        <div className="flex items-center gap-2.5">
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 text-cyan-300 drop-shadow-[0_0_6px_rgba(34,211,238,0.8)]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M3 12h4l2.5-6 4 12 2.5-6H21" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h2 className="font-display text-[15px] font-semibold tracking-wide text-slate-100 m-0">
            Simulation Controls
          </h2>
        </div>
        {activeDrawer && (
          <button
            type="button"
            onClick={() => setActiveDrawer(null)}
            className="text-[11px] text-cyan-300 hover:text-cyan-100 bg-cyan-500/10 border border-cyan-400/25 rounded-md px-2 py-0.5 cursor-pointer"
          >
            Done
          </button>
        )}
      </div>

      {/* Control Row 1: Subject Profile */}
      <div className="rounded-xl border border-sky-400/20 bg-slate-900/55 overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleDrawer('profile')}
          className="w-full flex items-center justify-between px-3 py-2.5 text-left hover:bg-sky-400/10 transition-colors cursor-pointer bg-transparent border-0"
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-300">
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9">
                <circle cx="12" cy="8" r="3.5" />
                <path d="M5 19.5c1.5-3.2 4.2-4.8 7-4.8s5.5 1.6 7 4.8" strokeLinecap="round" />
              </svg>
            </span>
            <div>
              <div className="text-[13px] font-medium text-slate-100">Subject Profile</div>
              <div className="text-[11px] text-slate-400">
                {profile.age}y • {profile.sex} • {profile.condition}
              </div>
            </div>
          </div>
          <span
            className={`text-sky-300/80 text-sm transition-transform ${
              activeDrawer === 'profile' ? 'rotate-90' : ''
            }`}
          >
            ›
          </span>
        </button>

        {activeDrawer === 'profile' && (
          <div className="px-3 pb-3 pt-1.5 border-t border-sky-400/15 space-y-2.5 text-xs">
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Age</span>
                <span className="font-tabular text-cyan-300">{profile.age} yrs</span>
              </div>
              <input
                type="range"
                min="18"
                max="80"
                value={profile.age}
                onChange={(e) => setProfile({ ...profile, age: Number(e.target.value) })}
                className="hud-slider"
              />
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {['Male', 'Female'].map((sex) => (
                <button
                  key={sex}
                  type="button"
                  onClick={() => setProfile({ ...profile, sex })}
                  className={`py-1 rounded-lg border text-[11px] font-medium cursor-pointer transition-all ${
                    profile.sex === sex
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                      : 'bg-slate-900/60 border-slate-700 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {sex}
                </button>
              ))}
            </div>

            <div>
              <div className="text-slate-400 mb-1 text-[11px]">Fitness Baseline</div>
              <div className="grid grid-cols-3 gap-1">
                {['Sedentary', 'Average', 'Athletic'].map((fit) => (
                  <button
                    key={fit}
                    type="button"
                    onClick={() => setProfile({ ...profile, fitness: fit })}
                    className={`py-1 rounded-md border text-[10px] cursor-pointer ${
                      profile.fitness === fit
                        ? 'bg-sky-500/25 border-sky-400 text-white'
                        : 'bg-slate-950/50 border-slate-700/80 text-slate-400'
                    }`}
                  >
                    {fit}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-slate-400 mb-1 text-[11px]">Health Profile</div>
              <select
                value={profile.condition}
                onChange={(e) => setProfile({ ...profile, condition: e.target.value })}
                className="w-full bg-slate-950/80 border border-sky-400/25 rounded-lg px-2 py-1.5 text-slate-200 text-xs focus:outline-none focus:border-cyan-400"
              >
                <option value="Healthy">Healthy Baseline</option>
                <option value="Hypertensive">Hypertensive (+BP)</option>
                <option value="Asthmatic">Asthmatic (+Resp)</option>
                <option value="Anxious">High Sympathetic Tone</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Control Row 2: Body Systems */}
      <div className="rounded-xl border border-sky-400/20 bg-slate-900/55 overflow-hidden">
        <button
          type="button"
          onClick={() => toggleDrawer('systems')}
          className="w-full flex items-center justify-between px-3 py-2.5 text-left hover:bg-sky-400/10 transition-colors cursor-pointer bg-transparent border-0"
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-300">
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9">
                <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
                <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
              </svg>
            </span>
            <div>
              <div className="text-[13px] font-medium text-slate-100">Body Systems</div>
              <div className="text-[11px] text-slate-400">
                {activeSystems.length} / {BODY_SYSTEMS.length} Hologram Layers
              </div>
            </div>
          </div>
          <span
            className={`text-sky-300/80 text-sm transition-transform ${
              activeDrawer === 'systems' ? 'rotate-90' : ''
            }`}
          >
            ›
          </span>
        </button>

        {activeDrawer === 'systems' && (
          <div className="px-3 pb-3 pt-1.5 border-t border-sky-400/15 space-y-1.5">
            {BODY_SYSTEMS.map((sys) => {
              const enabled = activeSystems.includes(sys.id);
              return (
                <button
                  key={sys.id}
                  type="button"
                  onClick={() => onToggleSystem(sys.id)}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer transition-all ${
                    enabled
                      ? 'bg-sky-500/15 border-sky-400/40 text-slate-100'
                      : 'bg-slate-950/50 border-slate-800 text-slate-500'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor: enabled ? sys.color : '#475569',
                        boxShadow: enabled ? `0 0 8px ${sys.color}` : 'none',
                      }}
                    />
                    {sys.label}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider">
                    {enabled ? 'ON' : 'OFF'}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Control Row 3: Simulation Mode */}
      <div className="rounded-xl border border-sky-400/20 bg-slate-900/55 overflow-hidden">
        <button
          type="button"
          onClick={() => toggleDrawer('mode')}
          className="w-full flex items-center justify-between px-3 py-2.5 text-left hover:bg-sky-400/10 transition-colors cursor-pointer bg-transparent border-0"
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-cyan-300">
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <div className="text-[13px] font-medium text-slate-100">Simulation Mode</div>
              <div className="text-[11px] text-slate-400">{simulationMode} / Detailed</div>
            </div>
          </div>
          <span
            className={`text-sky-300/80 text-sm transition-transform ${
              activeDrawer === 'mode' ? 'rotate-90' : ''
            }`}
          >
            ›
          </span>
        </button>

        {activeDrawer === 'mode' && (
          <div className="px-3 pb-3 pt-1.5 border-t border-sky-400/15 grid grid-cols-2 gap-1.5">
            {SIMULATION_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSimulationMode(m.id)}
                className={`p-2 rounded-lg border text-left cursor-pointer transition-all ${
                  simulationMode === m.id
                    ? 'bg-cyan-500/20 border-cyan-400 text-white'
                    : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="text-[11px] font-semibold">{m.id}</div>
                <div className="text-[10px] opacity-75 leading-tight mt-0.5">{m.desc}</div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Control Row 4: Advanced Settings */}
      <div className="rounded-xl border border-sky-400/20 bg-slate-900/55 overflow-hidden">
        <button
          type="button"
          onClick={() => toggleDrawer('advanced')}
          className="w-full flex items-center justify-between px-3 py-2.5 text-left hover:bg-sky-400/10 transition-colors cursor-pointer bg-transparent border-0"
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-300">
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            </span>
            <div>
              <div className="text-[13px] font-medium text-slate-100">Advanced Settings</div>
              <div className="text-[11px] text-slate-400">
                Intensity {intensity.toFixed(1)}x • Duration
              </div>
            </div>
          </div>
          <span
            className={`text-sky-300/80 text-sm transition-transform ${
              activeDrawer === 'advanced' ? 'rotate-90' : ''
            }`}
          >
            ›
          </span>
        </button>

        {activeDrawer === 'advanced' && (
          <div className="px-3 pb-3 pt-1.5 border-t border-sky-400/15 space-y-2.5 text-xs">
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Stimulus Intensity</span>
                <span className="font-tabular text-amber-300">{Math.round(intensity * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="1.8"
                step="0.1"
                value={intensity}
                onChange={(e) => setIntensity(Number(e.target.value))}
                className="hud-slider"
              />
            </div>
            <button
              type="button"
              onClick={onReset}
              className="w-full py-1.5 rounded-lg bg-slate-800/80 hover:bg-sky-500/20 border border-sky-400/25 text-sky-200 text-[11px] font-medium cursor-pointer transition-colors"
            >
              Reset All Parameters to Default
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
