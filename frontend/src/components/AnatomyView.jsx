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
    <div className="flex-1 px-4 sm:px-6 py-4 max-w-6xl w-full mx-auto flex flex-col gap-4 relative z-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-white m-0">
            Anatomical Systems Explorer
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5 m-0">
            Active Scenario: <span className="text-cyan-300 font-medium">{scenario.title}</span>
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* System Selector List */}
        <div className="lg:col-span-4 flex flex-col gap-2.5">
          {BODY_SYSTEMS.map((sys) => {
            const isSelected = focusedSystem === sys.id;
            const isVisibleInHud = activeSystems.includes(sys.id);
            return (
              <div
                key={sys.id}
                className={`hud-panel p-3.5 flex items-center justify-between gap-3 cursor-pointer ${
                  isSelected ? 'hud-panel-active' : 'hud-panel-interactive'
                }`}
                onClick={() => setFocusedSystem(sys.id)}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{
                      backgroundColor: sys.color,
                      boxShadow: `0 0 10px ${sys.color}`,
                    }}
                  />
                  <div>
                    <div className="text-sm font-semibold text-white">{sys.label}</div>
                    <div className="text-xs text-slate-400">{systemDetails[sys.id].status}</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleSystem(sys.id);
                  }}
                  className={`px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wider border cursor-pointer ${
                    isVisibleInHud
                      ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                      : 'bg-slate-800/70 border-slate-700 text-slate-400'
                  }`}
                >
                  {isVisibleInHud ? 'HUD ON' : 'HUD OFF'}
                </button>
              </div>
            );
          })}
        </div>

        {/* Detailed System Telemetry */}
        <div className="lg:col-span-8 hud-panel p-5 flex flex-col gap-4">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-sky-400/15 pb-3">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-cyan-300 font-semibold">
                System Telemetry
              </span>
              <h2 className="font-display text-lg sm:text-xl font-bold text-white mt-0.5 m-0">
                {detail.title}
              </h2>
            </div>
            <div className="flex gap-2">
              <span className="px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/35 text-sky-200 text-xs font-semibold font-tabular">
                {detail.primaryMetric}
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-slate-200 text-xs font-tabular">
                {detail.secondaryMetric}
              </span>
            </div>
          </div>

          <p className="text-sm text-slate-200 leading-relaxed bg-slate-900/60 border border-sky-400/15 rounded-xl p-3.5 m-0">
            {detail.mechanism}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {detail.biomarkers.map((bm) => (
              <div
                key={bm.label}
                className="rounded-xl bg-slate-900/55 border border-sky-400/20 px-4 py-3 flex items-center justify-between"
              >
                <span className="text-xs text-slate-400">{bm.label}</span>
                <span className="font-display text-base font-bold text-white font-tabular">
                  {bm.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
