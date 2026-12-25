import { useState } from 'react';
import { PHASES, PRESET_SCENARIOS } from '../data/simulationEngine';

export default function BottomDeck({
  progress,
  onProgressChange,
  isPlaying,
  onTogglePlay,
  activePhaseId,
  scenario,
  onSubmitPrompt,
  onSelectPreset,
  isListening,
  onToggleVoice,
}) {
  const [inputValue, setInputValue] = useState('');
  const [showPresets, setShowPresets] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    onSubmitPrompt(trimmed);
    setInputValue('');
    setShowPresets(false);
  };

  const handlePhaseClick = (phase) => {
    onProgressChange(phase.progress);
  };

  return (
    <div className="w-full flex flex-col gap-3 relative z-20 mt-1">
      {/* Activity Ribbon */}
      <div className="w-full max-w-3xl mx-auto hud-panel px-4 py-2.5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onTogglePlay}
              title={isPlaying ? 'Pause simulation' : 'Play simulation timeline'}
              className="w-7 h-7 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-200 flex items-center justify-center cursor-pointer transition-colors"
            >
              {isPlaying ? (
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                  <rect x="6" y="5" width="4" height="14" rx="1" />
                  <rect x="14" y="5" width="4" height="14" rx="1" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 ml-0.5" fill="currentColor">
                  <path d="M6 4l14 8-14 8V4z" />
                </svg>
              )}
            </button>
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-200">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-sky-400" fill="currentColor">
                <rect x="3" y="13" width="3" height="7" rx="1" />
                <rect x="9" y="8" width="3" height="12" rx="1" />
                <rect x="15" y="4" width="3" height="16" rx="1" />
              </svg>
              <span>Activity Ribbon</span>
            </div>
          </div>

          {/* Interactive Timeline Wave + Phase Nodes */}
          <div className="relative flex-1 pt-1 pb-4">
            {/* Glowing curved wave SVG */}
            <svg viewBox="0 0 500 26" className="w-full h-6 overflow-visible pointer-events-none">
              <defs>
                <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="35%" stopColor="#818cf8" />
                  <stop offset="68%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#fb923c" />
                </linearGradient>
              </defs>
              <path
                d="M 10 18 Q 90 12 175 16 T 340 8 T 490 16"
                fill="none"
                stroke="rgba(56,189,248,0.22)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 10 18 Q 90 12 175 16 T 340 8 T 490 16"
                fill="none"
                stroke="url(#ribbonGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="520"
                strokeDashoffset={520 - (progress / 100) * 520}
                className="transition-all duration-150"
              />
            </svg>

            {/* Range Scrubber Overlay */}
            <input
              type="range"
              aria-label="Simulation timeline progress"
              min="0"
              max="100"
              value={progress}
              onChange={(e) => onProgressChange(Number(e.target.value))}
              className="absolute inset-x-0 top-1 w-full h-5 opacity-0 cursor-pointer z-20"
            />

            {/* Phase Nodes */}
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-1">
              {PHASES.map((phase) => {
                const isActive = activePhaseId === phase.id;
                const isReached = progress >= phase.progress - 4;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    onClick={() => handlePhaseClick(phase)}
                    className="relative flex flex-col items-center group cursor-pointer bg-transparent border-0 p-0 z-30"
                  >
                    <span
                      className={`w-2.5 h-2.5 -mt-5 rounded-full border transition-all ${
                        isActive
                          ? 'scale-125 bg-amber-300 border-white shadow-[0_0_12px_#f59e0b]'
                          : isReached
                            ? 'bg-cyan-300 border-cyan-100 shadow-[0_0_8px_#22d3ee]'
                            : 'bg-slate-700 border-slate-500'
                      }`}
                    />
                    <span
                      className={`text-[11px] mt-1 transition-colors ${
                        isActive
                          ? 'text-amber-300 font-semibold'
                          : 'text-slate-400 group-hover:text-slate-200'
                      }`}
                    >
                      {phase.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Scenario Chips (Collapsible / Always Accessible) */}
      {showPresets && (
        <div className="flex flex-wrap items-center gap-2 px-1">
          {PRESET_SCENARIOS.map((preset) => {
            const active = scenario.id === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  onSelectPreset(preset);
                  setShowPresets(false);
                }}
                className={`px-3 py-1 rounded-full text-xs border transition-all cursor-pointer ${
                  active
                    ? 'bg-cyan-500/25 border-cyan-300 text-white shadow-[0_0_12px_rgba(34,211,238,0.3)]'
                    : 'bg-slate-900/75 border-sky-400/25 text-slate-300 hover:border-cyan-400/60 hover:text-white'
                }`}
              >
                {preset.title}
              </button>
            );
          })}
        </div>
      )}

      {/* Bottom Row: Scenario Input Bar + Contextual Insight Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
        {/* Scenario Prompt Input */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 hud-panel px-3 py-2 flex items-center gap-2.5 border-cyan-400/45 shadow-[0_0_24px_rgba(34,211,238,0.16)] focus-within:border-cyan-300 focus-within:shadow-[0_0_28px_rgba(34,211,238,0.28)]"
        >
          {/* Sparkle / Scenarios Trigger */}
          <button
            type="button"
            onClick={() => setShowPresets((v) => !v)}
            title="Browse preset biological scenarios"
            className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border transition-all cursor-pointer ${
              showPresets
                ? 'bg-cyan-400/25 border-cyan-300 text-cyan-200'
                : 'bg-sky-500/15 border-sky-400/35 text-cyan-300 hover:bg-sky-500/25'
            }`}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
              <path d="M12 2l2.1 6.4L20.5 10.5l-6.4 2.1L12 19l-2.1-6.4L3.5 10.5l6.4-2.1L12 2z" />
            </svg>
          </button>

          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Describe a biological scenario... (or click ✦ for presets)"
            className="flex-1 bg-transparent border-0 text-sm text-white placeholder-slate-400 focus:outline-none min-w-0"
          />

          {/* Preset Quick Toggle Pill */}
          <button
            type="button"
            onClick={() => setShowPresets((v) => !v)}
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] bg-slate-800/80 hover:bg-sky-500/20 border border-sky-400/25 text-sky-200 cursor-pointer shrink-0"
          >
            <span>Presets</span>
            <span>{showPresets ? '▾' : '▴'}</span>
          </button>

          {/* Voice Button */}
          <button
            type="button"
            onClick={onToggleVoice}
            title="Voice Scenario Dictation"
            className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border cursor-pointer transition-all ${
              isListening
                ? 'bg-pink-500/30 border-pink-400 text-pink-200 animate-pulse shadow-[0_0_12px_rgba(236,72,153,0.6)]'
                : 'bg-transparent border-transparent text-slate-400 hover:text-cyan-300 hover:bg-white/5'
            }`}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8" strokeLinecap="round" />
            </svg>
          </button>

          {/* Submit Arrow Button */}
          <button
            type="submit"
            title="Run Biological Simulation"
            className="w-9 h-9 rounded-full bg-gradient-to-tr from-sky-500 to-cyan-300 hover:brightness-110 text-slate-950 flex items-center justify-center shrink-0 border-0 shadow-[0_0_16px_rgba(34,211,238,0.6)] cursor-pointer transition-transform active:scale-95"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 ml-0.5" fill="currentColor">
              <path d="M3 20l18-8L3 4v6l12 2-12 2v6z" />
            </svg>
          </button>
        </form>

        {/* Bottom-Right Bio Insight Card */}
        <div className="lg:col-span-4 hud-panel px-4 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <span className="w-6 h-6 rounded-full border border-sky-400/45 bg-sky-500/15 text-cyan-300 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
              i
            </span>
            <p className="text-[12px] leading-snug text-slate-200 m-0 line-clamp-3">
              {scenario.insight}
            </p>
          </div>

          <svg viewBox="0 0 56 32" className="w-12 h-8 shrink-0 opacity-85">
            <path
              d="M2 18 H14 L19 8 L25 26 L30 4 L35 22 L39 18 H54"
              fill="none"
              stroke="#22d3ee"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
