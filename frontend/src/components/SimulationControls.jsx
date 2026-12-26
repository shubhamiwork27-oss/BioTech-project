import { BODY_SYSTEMS, PRESET_SCENARIOS } from '../data/simulationEngine';

const SIMULATION_MODES = [
  { id: 'Real-time', desc: '1x cadence' },
  { id: 'Detailed', desc: 'Micro markers' },
  { id: 'Accelerated', desc: '5x sweep' },
  { id: 'Stress Test', desc: 'Peak load' },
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
  durationMin,
  setDurationMin,
  scenario,
  onSelectPreset,
  onReset,
}) {
  const toggleDrawer = (id) => {
    setActiveDrawer((prev) => (prev === id ? null : id));
  };

  return (
    <section className="bj-panel bj-controls-panel" aria-label="Simulation Controls">
      <div className="bj-panel-head">
        <h2 className="bj-panel-title">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#22d3ee" strokeWidth="2">
            <path d="M3 12h4l2.5-6 4 12 2.5-6H21" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>Simulation Control</span>
        </h2>
        <span className="bj-mono" style={{ fontSize: 9.5, color: '#64748b' }}>
          CFG-01
        </span>
      </div>

      <div className="bj-controls-scroll">
        {/* 1. Subject Profile */}
        <div className="bj-accordion">
          <button
            type="button"
            onClick={() => toggleDrawer('profile')}
            className="bj-accordion__trigger"
          >
            <div className="bj-accordion__left">
              <span className="bj-accordion__icon">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <circle cx="12" cy="8" r="3.4" />
                  <path d="M5 19.5c1.5-3.2 4.2-4.8 7-4.8s5.5 1.6 7 4.8" strokeLinecap="round" />
                </svg>
              </span>
              <div style={{ minWidth: 0 }}>
                <div className="bj-accordion__name">Subject Profile</div>
                <div className="bj-accordion__meta">
                  {profile.age}y • {profile.sex} • {profile.fitness} • {profile.condition}
                </div>
              </div>
            </div>
            <span className={`bj-accordion__chev ${activeDrawer === 'profile' ? 'bj-accordion__chev--open' : ''}`}>
              ›
            </span>
          </button>

          {activeDrawer === 'profile' && (
            <div className="bj-accordion__body">
              <div className="bj-field-row">
                <span>Age Selector</span>
                <span className="bj-mono" style={{ color: '#22d3ee' }}>{profile.age} yrs</span>
              </div>
              <input
                type="range"
                min="18"
                max="80"
                value={profile.age}
                onChange={(e) => setProfile({ ...profile, age: Number(e.target.value) })}
                className="bj-slider"
              />

              <div className="bj-field-row">
                <span>Sex Selector</span>
              </div>
              <div className="bj-seg-grid bj-seg-grid--2">
                {['Male', 'Female'].map((sex) => (
                  <button
                    key={sex}
                    type="button"
                    onClick={() => setProfile({ ...profile, sex })}
                    className={`bj-chip-btn ${profile.sex === sex ? 'bj-chip-btn--active' : ''}`}
                  >
                    {sex}
                  </button>
                ))}
              </div>

              <div className="bj-field-row">
                <span>Fitness Baseline</span>
              </div>
              <div className="bj-seg-grid bj-seg-grid--3">
                {['Sedentary', 'Average', 'Athletic'].map((fit) => (
                  <button
                    key={fit}
                    type="button"
                    onClick={() => setProfile({ ...profile, fitness: fit })}
                    className={`bj-chip-btn ${profile.fitness === fit ? 'bj-chip-btn--active' : ''}`}
                  >
                    {fit}
                  </button>
                ))}
              </div>

              <div className="bj-field-row">
                <span>Health Baseline</span>
              </div>
              <select
                value={profile.condition}
                onChange={(e) => setProfile({ ...profile, condition: e.target.value })}
                className="bj-select"
              >
                <option value="Healthy">Healthy Baseline</option>
                <option value="Hypertensive">Hypertensive (+BP)</option>
                <option value="Asthmatic">Asthmatic (+Resp)</option>
                <option value="Anxious">High Sympathetic Tone</option>
              </select>
            </div>
          )}
        </div>

        {/* 2. Body Systems */}
        <div className="bj-accordion">
          <button
            type="button"
            onClick={() => toggleDrawer('systems')}
            className="bj-accordion__trigger"
          >
            <div className="bj-accordion__left">
              <span className="bj-accordion__icon">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
                  <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
                </svg>
              </span>
              <div style={{ minWidth: 0 }}>
                <div className="bj-accordion__name">Body Systems</div>
                <div className="bj-accordion__meta">
                  {activeSystems.length}/{BODY_SYSTEMS.length} Active 3D Layers
                </div>
              </div>
            </div>
            <span className={`bj-accordion__chev ${activeDrawer === 'systems' ? 'bj-accordion__chev--open' : ''}`}>
              ›
            </span>
          </button>

          {activeDrawer === 'systems' && (
            <div className="bj-accordion__body">
              {BODY_SYSTEMS.map((sys) => {
                const enabled = activeSystems.includes(sys.id);
                return (
                  <button
                    key={sys.id}
                    type="button"
                    onClick={() => onToggleSystem(sys.id)}
                    className={`bj-system-toggle ${enabled ? '' : 'bj-system-toggle--off'}`}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: '50%',
                          backgroundColor: enabled ? sys.color : '#475569',
                        }}
                      />
                      {sys.label}
                    </span>
                    <span className="bj-mono" style={{ fontSize: 9.5, color: enabled ? '#22d3ee' : '#64748b' }}>
                      {enabled ? 'ON' : 'OFF'}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 3. Simulation Mode */}
        <div className="bj-accordion">
          <button
            type="button"
            onClick={() => toggleDrawer('mode')}
            className="bj-accordion__trigger"
          >
            <div className="bj-accordion__left">
              <span className="bj-accordion__icon">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" strokeLinejoin="round" />
                </svg>
              </span>
              <div style={{ minWidth: 0 }}>
                <div className="bj-accordion__name">Simulation Mode</div>
                <div className="bj-accordion__meta">{simulationMode} Telemetry</div>
              </div>
            </div>
            <span className={`bj-accordion__chev ${activeDrawer === 'mode' ? 'bj-accordion__chev--open' : ''}`}>
              ›
            </span>
          </button>

          {activeDrawer === 'mode' && (
            <div className="bj-accordion__body">
              <div className="bj-seg-grid bj-seg-grid--2">
                {SIMULATION_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSimulationMode(m.id)}
                    className={`bj-chip-btn ${simulationMode === m.id ? 'bj-chip-btn--active' : ''}`}
                    style={{ textAlign: 'left', padding: '5px 7px' }}
                  >
                    <div style={{ fontWeight: 600 }}>{m.id}</div>
                    <div style={{ fontSize: 9.5, opacity: 0.72 }}>{m.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 4. Duration & Intensity */}
        <div className="bj-accordion">
          <button
            type="button"
            onClick={() => toggleDrawer('duration')}
            className="bj-accordion__trigger"
          >
            <div className="bj-accordion__left">
              <span className="bj-accordion__icon">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" strokeLinecap="round" />
                </svg>
              </span>
              <div style={{ minWidth: 0 }}>
                <div className="bj-accordion__name">Duration & Intensity</div>
                <div className="bj-accordion__meta">
                  {durationMin} min • {Math.round(intensity * 100)}% load
                </div>
              </div>
            </div>
            <span className={`bj-accordion__chev ${activeDrawer === 'duration' ? 'bj-accordion__chev--open' : ''}`}>
              ›
            </span>
          </button>

          {activeDrawer === 'duration' && (
            <div className="bj-accordion__body">
              <div className="bj-field-row">
                <span>Stimulus Intensity</span>
                <span className="bj-mono" style={{ color: '#fcd34d' }}>{Math.round(intensity * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="1.8"
                step="0.1"
                value={intensity}
                onChange={(e) => setIntensity(Number(e.target.value))}
                className="bj-slider"
              />
              <div className="bj-field-row">
                <span>Window Duration</span>
                <span className="bj-mono" style={{ color: '#22d3ee' }}>{durationMin} min</span>
              </div>
              <input
                type="range"
                min="3"
                max="30"
                step="1"
                value={durationMin}
                onChange={(e) => setDurationMin(Number(e.target.value))}
                className="bj-slider"
              />
            </div>
          )}
        </div>

        {/* 5. Advanced Config & Presets */}
        <div className="bj-accordion">
          <button
            type="button"
            onClick={() => toggleDrawer('advanced')}
            className="bj-accordion__trigger"
          >
            <div className="bj-accordion__left">
              <span className="bj-accordion__icon">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
              </span>
              <div style={{ minWidth: 0 }}>
                <div className="bj-accordion__name">Advanced Config</div>
                <div className="bj-accordion__meta">Scenario Presets & Reset</div>
              </div>
            </div>
            <span className={`bj-accordion__chev ${activeDrawer === 'advanced' ? 'bj-accordion__chev--open' : ''}`}>
              ›
            </span>
          </button>

          {activeDrawer === 'advanced' && (
            <div className="bj-accordion__body">
              <div className="bj-field-row">
                <span>Quick Biological Presets</span>
              </div>
              <select
                value={scenario.id}
                onChange={(e) => {
                  const found = PRESET_SCENARIOS.find((p) => p.id === e.target.value);
                  if (found) onSelectPreset(found);
                }}
                className="bj-select"
              >
                {PRESET_SCENARIOS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={onReset}
                className="bj-chip-btn"
                style={{ width: '100%', padding: '5px 8px' }}
              >
                Reset Simulation Baseline
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
