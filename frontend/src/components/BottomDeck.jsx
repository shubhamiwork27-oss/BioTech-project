import { useCallback, useMemo } from 'react';
import { LuActivity, LuBrain, LuHeartPulse, LuShieldAlert, LuWind } from 'react-icons/lu';
import { PRESET_SCENARIOS } from '../data/simulationEngine';
import ActivityRibbon from './reactbits/ActivityRibbon';
import PromptBar from './reactbits/PromptBar';

const BIO_SOURCES = [
  { key: 'cardio', name: 'Cardiovascular', description: 'Heart rate, BP & output', icon: LuHeartPulse },
  { key: 'neural', name: 'Nervous System', description: 'Cortex, stress & alertness', icon: LuBrain },
  { key: 'pulmonary', name: 'Respiratory', description: 'Ventilation & SpO2', icon: LuWind },
  { key: 'endocrine', name: 'Endocrine', description: 'Adrenaline & cortisol', icon: LuActivity },
];

const BIO_COMMANDS = [
  { key: 'adrenaline', name: '/adrenaline', description: 'Acute fight-or-flight surge' },
  { key: 'sprint', name: '/sprint', description: '100m anaerobic VO2 spike' },
  { key: 'meditate', name: '/meditate', description: 'Deep parasympathetic calm' },
  { key: 'cold', name: '/cold', description: 'Cold plunge thermogenesis' },
  { key: 'fever', name: '/fever', description: 'Viral cytokine fever cascade' },
  { key: 'reset', name: '/reset', description: 'Return to baseline homeostasis' },
];

const BIO_MODELS = [
  { key: 'biosim-v3', name: 'BIO-SIM v3', tag: 'Multi-Organ' },
  { key: 'neuro-endo', name: 'Neuro-Endo', tag: 'Hormonal' },
  { key: 'cardio-pulm', name: 'Cardio-Pulm', tag: 'Hemodynamic' },
];

const EFFORT_LEVELS = ['Low', 'Balanced', 'High', 'Detail', 'Max'];

export default function BottomDeck({
  timelineData,
  timelineIndex,
  onSelectTimelineIndex,
  isPlaying,
  onTogglePlay,
  isThinking,
  onStopThinking,
  onSubmitPrompt,
  onSelectPreset,
  onReset,
  onDictateCapture,
  onEffortChange,
}) {
  const ribbonData = useMemo(
    () => timelineData.map((pt) => ({ label: pt.label, value: pt.value })),
    [timelineData]
  );

  const handleSend = useCallback(
    (rawText) => {
      const text = rawText.trim();
      if (!text) return;
      const lower = text.toLowerCase();

      if (lower.startsWith('/reset')) {
        onReset();
        return;
      }
      if (lower.startsWith('/adrenaline')) {
        onSelectPreset(PRESET_SCENARIOS[0]);
        return;
      }
      if (lower.startsWith('/sprint')) {
        onSelectPreset(PRESET_SCENARIOS[1]);
        return;
      }
      if (lower.startsWith('/meditate')) {
        onSelectPreset(PRESET_SCENARIOS[2]);
        return;
      }
      if (lower.startsWith('/cold')) {
        onSelectPreset(PRESET_SCENARIOS[4]);
        return;
      }
      if (lower.startsWith('/fever')) {
        onSelectPreset(PRESET_SCENARIOS[5]);
        return;
      }

      onSubmitPrompt(text);
    },
    [onReset, onSelectPreset, onSubmitPrompt]
  );

  return (
    <footer className="bj-bottom-deck">
      {/* Official React Bits ActivityRibbon — Biological Simulation Timeline */}
      <div className="bj-panel bj-ribbon-shell">
        <button
          type="button"
          onClick={onTogglePlay}
          title={isPlaying ? 'Pause simulation playback' : 'Play simulation timeline'}
          aria-label={isPlaying ? 'Pause simulation playback' : 'Play simulation timeline'}
          className="bj-play-btn"
        >
          {isPlaying ? (
            <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" style={{ marginLeft: 1 }}>
              <path d="M6 4l14 8-14 8V4z" />
            </svg>
          )}
        </button>

        <ActivityRibbon
          className="bio-activity-ribbon"
          data={ribbonData}
          label="Timeline • Start → Peak → Recovery"
          unit="BPM"
          index={timelineIndex}
          onIndexChange={(idx) => onSelectTimelineIndex(idx)}
          color="#22d3ee"
          height={28}
          strokeWidth={2}
          rounded
          showGrid={false}
          showDelta
          showRange
        />
      </div>

      {/* Official React Bits PromptBar — Natural-Language Biological Scenario Command Bar */}
      <div className="bj-prompt-shell">
        <PromptBar
          className="bio-prompt-bar"
          placeholder="What happens inside the human body during an adrenaline surge?"
          sources={BIO_SOURCES}
          commands={BIO_COMMANDS}
          models={BIO_MODELS}
          defaultModel="biosim-v3"
          efforts={EFFORT_LEVELS}
          defaultEffort="High"
          onEffortChange={onEffortChange}
          busy={isThinking}
          onSend={handleSend}
          onStop={onStopThinking}
          onDictate={onDictateCapture}
          background="rgba(6, 14, 30, 0.9)"
          menuBackground="#08142b"
          color="#f1f5f9"
          sparkColor="#22d3ee"
          sparkBoost={0.7}
          width={980}
          radius={12}
          maxRows={2}
        />
        <span
          className="bj-demo-tag"
          title="Simulated frontend physiological model"
          style={{ alignSelf: 'center', flexShrink: 0 }}
        >
          <LuShieldAlert size={11} />
          <span>DEMO</span>
        </span>
      </div>
    </footer>
  );
}
