import { useState } from 'react';
import { BODY_SYSTEMS } from '../data/simulationEngine';

export default function AnatomyView({
  telemetry,
  scenario,
  activeSystems,
  onToggleSystem,
  onReturnToSimulation,
}) {
  const [focusedSystem, setFocusedSystem] = useState('nervous');

  const systemDetails = {
    nervous: {
      title: 'Central & Autonomic Nervous System',
      status: scenario.brainStatus,
      primaryMetric: `${telemetry.focus}% Focus`,
      secondaryMetric: `${telemetry.alertness}% Alertness`,
      mechanism: scenario.organNotes.brain,
      biomarkers: [
        { label: 'Prefrontal Cortex Activity', value: `${telemetry.focus}%` },
        { label: 'Limbic / Stress Arousal', value: `${telemetry.stress}%` },
        { label: 'Synaptic Alertness Index', value: `${telemetry.alertness}%` },
        { label: 'Sympathetic Tone', value: telemetry.adrenaline > 1.8 ? 'Elevated' : 'Balanced' },
      ],
    },
    cardiovascular: {
      title: 'Cardiovascular & Hemodynamic Network',
      status: `${telemetry.hr} BPM`,
      primaryMetric: `${telemetry.sbp}/${telemetry.dbp} mmHg`,
      secondaryMetric: `CO ~${((telemetry.hr * 70) / 1000).toFixed(1)} L/min`,
      mechanism: scenario.organNotes.heart,
      biomarkers: [
        { label: 'Heart Rate (Sinus)', value: `${telemetry.hr} BPM` },
        { label: 'Arterial Blood Pressure', value: `${telemetry.sbp}/${telemetry.dbp} mmHg` },
        { label: 'Mean Arterial Pressure', value: `${Math.round((telemetry.sbp + 2 * telemetry.dbp) / 3)} mmHg` },
        { label: 'Estimated Cardiac Output', value: `${((telemetry.hr * 72) / 1000).toFixed(1)} L/min` },
      ],
    },
    respiratory: {
      title: 'Pulmonary & Gas Exchange System',
      status: `${telemetry.resp} /min`,
      primaryMetric: `${telemetry.spo2}% SpO2`,
      secondaryMetric: `VE ${(telemetry.resp * 0.52).toFixed(1)} L/min`,
      mechanism: scenario.organNotes.lungs,
      biomarkers: [
        { label: 'Respiratory Rate', value: `${telemetry.resp} breaths/min` },
        { label: 'Blood Oxygen Saturation', value: `${telemetry.spo2}%` },
        { label: 'Minute Ventilation (Est.)', value: `${(telemetry.resp * 0.52).toFixed(1)} L/min` },
        { label: 'Bronchial Airway State', value: telemetry.adrenaline > 2 ? 'Dilated' : 'Normal' },
      ],
    },
    digestive: {
      title: 'Gastrointestinal & Metabolic Tract',
      status: telemetry.adrenaline > 2.2 ? 'Perfusion Shunted' : 'Active Absorption',
      primaryMetric: `${Math.max(18, 65 - Math.round(telemetry.adrenaline * 10))}% Gut Flow`,
      secondaryMetric: `${telemetry.temp.toFixed(1)}°C Visceral`,
      mechanism:
        telemetry.adrenaline > 2.2
          ? 'Sympathetic vasoconstriction temporarily redirects splanchnic blood flow toward skeletal muscle and brain.'
          : 'Parasympathetic vagal activity supports peristalsis, enzyme secretion, and nutrient uptake.',
      biomarkers: [
        { label: 'Splanchnic Blood Flow', value: `${Math.max(18, 65 - Math.round(telemetry.adrenaline * 10))}%` },
        { label: 'Motility Index', value: telemetry.stress > 65 ? 'Reduced' : 'Normal' },
        { label: 'Hepatic Glycogenolysis', value: telemetry.adrenaline > 2 ? 'Accelerated' : 'Baseline' },
        { label: 'Core Thermal Coupling', value: `${telemetry.temp.toFixed(1)}°C` },
      ],
    },
    endocrine: {
      title: 'Endocrine & Genomic Regulation',
      status: scenario.dnaStatus,
      primaryMetric: `${telemetry.adrenaline.toFixed(1)}x Adrenaline`,
      secondaryMetric: `${telemetry.cortisol.toFixed(1)}x Cortisol`,
      mechanism: scenario.organNotes.dna,
      biomarkers: [
        { label: 'Adrenaline (Epinephrine)', value: `${telemetry.adrenaline.toFixed(1)}x` },
        { label: 'Cortisol Axis (HPA)', value: `${telemetry.cortisol.toFixed(1)}x` },
        { label: 'Dopamine Drive', value: `${telemetry.dopamine.toFixed(1)}x` },
        { label: 'Cellular Gene Response', value: scenario.dnaStatus },
      ],
    },
  };

  const detail = systemDetails[focusedSystem];

  return (
    <div className="bj-subview">
      <div style={{ maxWidth: 1220, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h1 className="bj-display" style={{ margin: 0, fontSize: 22, color: '#f8fafc' }}>
              Anatomical Systems Explorer
            </h1>
            <p style={{ margin: '3px 0 0', fontSize: 12.5, color: '#94a3b8' }}>
              Active Scenario: <span style={{ color: '#22d3ee' }}>{scenario.title}</span> •{' '}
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

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 340px) minmax(0, 1fr)', gap: 14 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {BODY_SYSTEMS.map((sys) => {
              const isSelected = focusedSystem === sys.id;
              const isVisible = activeSystems.includes(sys.id);
              return (
                <div
                  key={sys.id}
                  onClick={() => setFocusedSystem(sys.id)}
                  className={`bj-panel ${isSelected ? 'bj-panel--active' : ''}`}
                  style={{
                    padding: '10px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        background: sys.color,
                        boxShadow: `0 0 8px ${sys.color}`,
                      }}
                    />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#f8fafc' }}>{sys.label}</div>
                      <div style={{ fontSize: 11, color: '#94a3b8' }}>{systemDetails[sys.id].status}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSystem(sys.id);
                    }}
                    className={`bj-chip-btn ${isVisible ? 'bj-chip-btn--active' : ''}`}
                  >
                    {isVisible ? '3D ON' : '3D OFF'}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="bj-panel" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10, borderBottom: '1px solid rgba(56,189,248,0.16)', paddingBottom: 12 }}>
              <div>
                <div className="bj-mono" style={{ fontSize: 10, color: '#22d3ee', letterSpacing: '0.08em' }}>
                  SYSTEM TELEMETRY
                </div>
                <h2 className="bj-display" style={{ margin: '4px 0 0', fontSize: 19, color: '#f8fafc' }}>
                  {detail.title}
                </h2>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <span className="bj-status-pill">{detail.primaryMetric}</span>
                <span className="bj-status-pill">{detail.secondaryMetric}</span>
              </div>
            </div>

            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: '#cbd5e1', background: 'rgba(4,10,22,0.7)', padding: 12, borderRadius: 8, border: '1px solid rgba(56,189,248,0.14)' }}>
              {detail.mechanism}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
              {detail.biomarkers.map((bm) => (
                <div
                  key={bm.label}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 8,
                    border: '1px solid rgba(56,189,248,0.18)',
                    background: 'rgba(6,13,28,0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                  }}
                >
                  <span style={{ fontSize: 11.5, color: '#94a3b8' }}>{bm.label}</span>
                  <span className="bj-mono" style={{ fontSize: 13.5, fontWeight: 700, color: '#f8fafc' }}>
                    {bm.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
