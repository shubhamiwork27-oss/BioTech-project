import { PHASES } from '../data/simulationEngine';

export default function InsightsView({ scenario, telemetry, profile, onReturnToSimulation }) {
  const kfs = scenario.keyframes;
  const autonomicScore = Math.min(99, Math.max(12, Math.round((telemetry.adrenaline / 4.5) * 100)));

  return (
    <div className="bj-subview">
      <div style={{ maxWidth: 1220, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h1 className="bj-display" style={{ margin: 0, fontSize: 22, color: '#f8fafc' }}>
              Physiological Insights & Cascade Matrix
            </h1>
            <p style={{ margin: '3px 0 0', fontSize: 12.5, color: '#94a3b8' }}>
              {scenario.title} ({profile.age}y {profile.sex}, {profile.fitness}) •{' '}
              <span className="bj-demo-tag">SIMULATION PREVIEW</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onReturnToSimulation}
            className="bj-chip-btn bj-chip-btn--active"
            style={{ padding: '6px 14px', fontSize: 12 }}
          >
            ← Back to Command HUD
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
          <div className="bj-panel" style={{ padding: 14 }}>
            <div className="bj-mono" style={{ fontSize: 10, color: '#94a3b8' }}>PRIMARY TAKEAWAY</div>
            <p style={{ margin: '8px 0 0', fontSize: 13, lineHeight: 1.5, color: '#e2e8f0' }}>
              {scenario.insight}
            </p>
          </div>

          <div className="bj-panel" style={{ padding: 14 }}>
            <div className="bj-mono" style={{ fontSize: 10, color: '#94a3b8' }}>AUTONOMIC DRIVE BALANCE</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 8 }}>
              <span className="bj-display bj-mono" style={{ fontSize: 20, fontWeight: 700, color: '#fcd34d' }}>
                {autonomicScore}% Sympathetic
              </span>
              <span className="bj-mono" style={{ fontSize: 11, color: '#7dd3fc' }}>
                {100 - autonomicScore}% Parasympathetic
              </span>
            </div>
            <div style={{ width: '100%', height: 8, borderRadius: 999, background: 'rgba(34,211,238,0.2)', overflow: 'hidden', marginTop: 10 }}>
              <div style={{ width: `${autonomicScore}%`, height: '100%', background: 'linear-gradient(90deg, #f59e0b, #f43f5e)' }} />
            </div>
          </div>

          <div className="bj-panel" style={{ padding: 14 }}>
            <div className="bj-mono" style={{ fontSize: 10, color: '#94a3b8' }}>ENDOCRINE TRIAD</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 10, textAlign: 'center' }}>
              {[
                { label: 'Adrenaline', val: `${telemetry.adrenaline}x`, color: '#fcd34d' },
                { label: 'Cortisol', val: `${telemetry.cortisol}x`, color: '#fda4af' },
                { label: 'Dopamine', val: `${telemetry.dopamine}x`, color: '#67e8f9' },
              ].map((h) => (
                <div key={h.label} style={{ padding: 8, borderRadius: 8, background: 'rgba(4,10,22,0.75)', border: '1px solid rgba(56,189,248,0.18)' }}>
                  <div style={{ fontSize: 10, color: '#94a3b8' }}>{h.label}</div>
                  <div className="bj-mono" style={{ fontSize: 15, fontWeight: 700, color: h.color, marginTop: 2 }}>{h.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bj-panel" style={{ padding: 16, overflowX: 'auto' }}>
          <h2 className="bj-display" style={{ margin: '0 0 10px', fontSize: 15, color: '#f8fafc' }}>
            4-Phase Physiological Trajectory
          </h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 12.5 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(56,189,248,0.2)', color: '#94a3b8' }}>
                <th style={{ padding: '8px 10px' }}>Phase</th>
                <th style={{ padding: '8px 10px' }}>Heart Rate</th>
                <th style={{ padding: '8px 10px' }}>Blood Pressure</th>
                <th style={{ padding: '8px 10px' }}>Respiration</th>
                <th style={{ padding: '8px 10px' }}>Core Temp</th>
                <th style={{ padding: '8px 10px' }}>Adrenaline</th>
                <th style={{ padding: '8px 10px' }}>Focus / Stress</th>
              </tr>
            </thead>
            <tbody className="bj-mono">
              {PHASES.map((phase, idx) => {
                const row = kfs[idx];
                const isCurrent = telemetry.activePhaseId === phase.id;
                return (
                  <tr
                    key={phase.id}
                    style={{
                      borderBottom: '1px solid rgba(56,189,248,0.1)',
                      background: isCurrent ? 'rgba(34,211,238,0.1)' : 'transparent',
                      color: isCurrent ? '#f8fafc' : '#cbd5e1',
                    }}
                  >
                    <td style={{ padding: '9px 10px', fontWeight: 600 }}>{phase.label}</td>
                    <td style={{ padding: '9px 10px' }}>{row.hr} BPM</td>
                    <td style={{ padding: '9px 10px' }}>{row.sbp}/{row.dbp} mmHg</td>
                    <td style={{ padding: '9px 10px' }}>{row.resp} /min</td>
                    <td style={{ padding: '9px 10px' }}>{row.temp.toFixed(1)}°C</td>
                    <td style={{ padding: '9px 10px', color: '#fcd34d' }}>{row.adrenaline.toFixed(1)}x</td>
                    <td style={{ padding: '9px 10px' }}>{row.focus}% / {row.stress}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
