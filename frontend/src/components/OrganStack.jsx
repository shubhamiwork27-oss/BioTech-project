export default function OrganStack({
  telemetry,
  scenario,
  selectedOrgan,
  onSelectOrgan,
}) {
  const beatDuration = `${Math.max(0.32, 60 / telemetry.hr).toFixed(2)}s`;
  const breathDuration = `${Math.max(1.4, 60 / telemetry.resp).toFixed(2)}s`;

  const cards = [
    {
      id: 'brain',
      title: 'Brain',
      value: scenario.brainStatus,
      valueClass: 'text-emerald-400',
      note: scenario.organNotes.brain,
      renderIcon: () => (
        <svg viewBox="0 0 80 68" className="w-16 h-14 drop-shadow-[0_0_12px_rgba(244,114,182,0.5)]">
          <defs>
            <linearGradient id="brainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f472b6" />
              <stop offset="55%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
          <path
            d="M38 14c-8-4-20-1-24 8-5 4-6 14-1 20 2 6 9 9 16 8 3 3 7 4 10 3V14z"
            fill="url(#brainGrad)"
            opacity="0.88"
          />
          <path
            d="M41 14c8-4 20-1 24 8 5 4 6 14 1 20-2 6-9 9-16 8-3 3-7 4-10 3V14z"
            fill="url(#brainGrad)"
            opacity="0.72"
          />
          {/* Sulci / neural folds */}
          <path
            d="M20 24c5-2 8 2 12 0M16 33c6 1 9-3 15-1M22 41c5-2 8 1 12 0M46 23c5 2 9-2 13 1M45 33c6-1 10 2 16 0M46 42c4 2 8-1 11 0"
            fill="none"
            stroke="#e0f2fe"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Brainstem */}
          <path d="M37 49c0 6-2 10-3 13h10c-1-4-2-8-2-13" fill="#38bdf8" opacity="0.8" />
        </svg>
      ),
    },
    {
      id: 'heart',
      title: 'Heart',
      value: `${telemetry.hr} BPM`,
      valueClass: 'text-slate-100 font-tabular',
      sparkline: 'M2 12 L10 12 L13 5 L16 18 L19 3 L22 15 L25 12 L34 12 L37 7 L40 16 L43 12 L56 12',
      sparkColor: '#38bdf8',
      renderIcon: () => (
        <div style={{ '--beat-duration': beatDuration }} className="animate-heartbeat">
          <svg viewBox="0 0 72 72" className="w-14 h-14">
            <defs>
              <linearGradient id="heartGrad" x1="20%" y1="0%" x2="80%" y2="100%">
                <stop offset="0%" stopColor="#fb7185" />
                <stop offset="50%" stopColor="#e11d48" />
                <stop offset="100%" stopColor="#7f1d1d" />
              </linearGradient>
            </defs>
            {/* Aorta & vessels */}
            <path
              d="M32 18V9c0-3 5-5 9-2v12M43 18l5-8M25 22l-4-6"
              fill="none"
              stroke="#60a5fa"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Heart muscle body */}
            <path
              d="M35 22c-6-6-17-3-19 7-2 12 10 24 20 32 10-7 21-18 19-30-2-9-11-13-17-8z"
              fill="url(#heartGrad)"
              stroke="#fda4af"
              strokeWidth="1.2"
            />
            {/* Coronary vessels */}
            <path
              d="M34 25c2 8 1 18-3 26M36 33c6 2 10 6 12 11"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.85"
            />
          </svg>
        </div>
      ),
    },
    {
      id: 'lungs',
      title: 'Lungs',
      value: `${telemetry.resp} /min`,
      valueClass: 'text-slate-100 font-tabular',
      sparkline: 'M2 14 Q9 5 15 13 T28 12 T41 13 T56 12',
      sparkColor: '#38bdf8',
      renderIcon: () => (
        <div style={{ '--breath-duration': breathDuration }} className="animate-breathe">
          <svg viewBox="0 0 76 70" className="w-15 h-14 drop-shadow-[0_0_10px_rgba(244,63,94,0.4)]">
            <defs>
              <linearGradient id="lungGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fca5a5" />
                <stop offset="65%" stopColor="#fb7185" />
                <stop offset="100%" stopColor="#9f1239" />
              </linearGradient>
            </defs>
            {/* Trachea */}
            <path d="M38 6v20M38 24l-8 7M38 24l8 7" stroke="#93c5fd" strokeWidth="3.2" strokeLinecap="round" />
            {/* Left & Right Lobes */}
            <path
              d="M34 21c-9 1-19 10-22 25-2 9 3 15 11 14 5-1 10-4 11-11V21z"
              fill="url(#lungGrad)"
              opacity="0.88"
              stroke="#fda4af"
              strokeWidth="1"
            />
            <path
              d="M42 21c9 1 19 10 22 25 2 9-3 15-11 14-5-1-10-4-11-11V21z"
              fill="url(#lungGrad)"
              opacity="0.88"
              stroke="#fda4af"
              strokeWidth="1"
            />
            {/* Bronchioles */}
            <path
              d="M30 31l-7 7M26 36l-6 9M46 31l7 7M50 36l6 9"
              stroke="#e0f2fe"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.7"
            />
          </svg>
        </div>
      ),
    },
    {
      id: 'dna',
      title: 'DNA',
      value: scenario.dnaStatus,
      valueClass: 'text-emerald-400',
      hasStatusDot: true,
      renderIcon: () => (
        <svg viewBox="0 0 60 72" className="w-12 h-14 drop-shadow-[0_0_12px_rgba(34,211,238,0.65)]">
          <defs>
            <linearGradient id="dnaStrandA" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#67e8f9" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
            <linearGradient id="dnaStrandB" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          {/* Base-pair rungs */}
          <g stroke="#7dd3fc" strokeWidth="1.8" opacity="0.75">
            <line x1="18" y1="12" x2="42" y2="12" />
            <line x1="22" y1="20" x2="38" y2="20" />
            <line x1="22" y1="34" x2="38" y2="34" />
            <line x1="18" y1="42" x2="42" y2="42" />
            <line x1="21" y1="54" x2="39" y2="54" />
            <line x1="18" y1="62" x2="42" y2="62" />
          </g>
          {/* Helix curves */}
          <path
            d="M16 6c0 12 28 16 28 28S16 50 16 66"
            fill="none"
            stroke="url(#dnaStrandA)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M44 6c0 12-28 16-28 28s28 16 28 32"
            fill="none"
            stroke="url(#dnaStrandB)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-3 w-full">
      {cards.map((card) => {
        const isSelected = selectedOrgan === card.id;
        return (
          <button
            key={card.id}
            type="button"
            onClick={() => onSelectOrgan(isSelected ? null : card.id)}
            className={`hud-panel hud-panel-interactive relative flex items-center gap-3 px-3.5 py-2.5 text-left cursor-pointer border border-sky-400/25 ${
              isSelected ? 'hud-panel-active' : ''
            }`}
          >
            {card.hasStatusDot && (
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
            )}

            <div className="w-16 h-14 flex items-center justify-center shrink-0">
              {card.renderIcon()}
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-medium text-slate-200">{card.title}</div>
              <div className={`text-[15px] font-semibold leading-tight mt-0.5 ${card.valueClass}`}>
                {card.value}
              </div>

              {card.sparkline && (
                <svg viewBox="0 0 58 20" className="w-16 h-4 mt-1.5 overflow-visible">
                  <path
                    d={card.sparkline}
                    fill="none"
                    stroke={card.sparkColor}
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.85"
                  />
                </svg>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
