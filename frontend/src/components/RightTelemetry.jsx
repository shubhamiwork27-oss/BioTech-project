import { useEffect, useState } from 'react';

function DeltaBadge({ value, suffix = '%', positiveIsGood = false }) {
  if (value === 0) {
    return <span className="text-[11px] text-slate-400 font-medium">● Baseline</span>;
  }
  const isUp = value > 0;
  const color =
    positiveIsGood
      ? isUp
        ? 'text-emerald-400'
        : 'text-amber-400'
      : isUp
        ? 'text-emerald-400'
        : 'text-sky-400';

  return (
    <span className={`text-[11px] font-medium font-tabular ${color}`}>
      {isUp ? '▲ +' : '▼ '}
      {value}
      {suffix}
    </span>
  );
}

export default function RightTelemetry({ telemetry, isPlaying }) {
  const [waveTick, setWaveTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWaveTick((t) => (t + 1) % 360);
    }, isPlaying ? 55 : 95);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Generate smooth animated dual-frequency plethysmograph wave
  const amp = Math.min(18, 7 + (telemetry.hr - 55) * 0.12);
  const freq = 0.055 + (telemetry.hr - 60) * 0.0005;
  const phase = waveTick * 0.14;
  const wavePoints = [];
  for (let x = 0; x <= 320; x += 8) {
    const y =
      22 +
      Math.sin(x * freq - phase) * amp * 0.72 +
      Math.cos(x * freq * 1.9 - phase * 1.2) * amp * 0.32;
    wavePoints.push(`${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)}`);
  }
  const wavePath = wavePoints.join(' ');

  // Adrenaline bar percentage (max ~6.0x)
  const adrPercent = Math.min(100, Math.max(8, (telemetry.adrenaline / 5.5) * 100));

  // Temperature trend mapping (35.5°C to 39.5°C)
  const minT = 35.5;
  const maxT = 39.5;
  const tempCoords = telemetry.tempSeries.map((val, idx) => {
    const x = 36 + idx * 44;
    const clamped = Math.min(maxT, Math.max(minT, val));
    const y = 64 - ((clamped - minT) / (maxT - minT)) * 52;
    return { x, y, val };
  });

  const tempLineD = tempCoords
    .map((pt, i) => {
      if (i === 0) return `M ${pt.x} ${pt.y}`;
      const prev = tempCoords[i - 1];
      const cx = (prev.x + pt.x) / 2;
      return `C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
    })
    .join(' ');

  const tempAreaD = `${tempLineD} L ${tempCoords[tempCoords.length - 1].x} 70 L ${tempCoords[0].x} 70 Z`;
  const focusPt = tempCoords[5];

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* 1. LIVE VITALS CARD */}
      <div className="hud-panel p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 text-cyan-300"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M2 12h4l2.5-6 4 12 2.5-6H22" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <h2 className="font-display text-[15px] font-semibold text-slate-100 m-0">
              Live Vitals
            </h2>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[11px] font-medium text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Real-time
          </div>
        </div>

        {/* 3-Column Metrics */}
        <div className="grid grid-cols-3 gap-2 divide-x divide-sky-400/15">
          {/* Heart Rate */}
          <div className="pr-1">
            <div className="flex items-start gap-2">
              <svg viewBox="0 0 24 24" className="w-6 h-6 text-rose-500 shrink-0 mt-0.5 drop-shadow-[0_0_8px_rgba(244,63,94,0.7)]" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              <div>
                <div className="font-display text-2xl font-bold text-white leading-none font-tabular">
                  {telemetry.hr}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">BPM</div>
                <DeltaBadge value={telemetry.hrDeltaPct} />
              </div>
            </div>
          </div>

          {/* Blood Pressure */}
          <div className="pl-2.5 pr-1">
            <div className="flex items-start gap-1.5">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-rose-500 shrink-0 mt-0.5 drop-shadow-[0_0_6px_rgba(244,63,94,0.6)]" fill="currentColor">
                <path d="M12 2.5C12 2.5 5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.5 12 2.5z" />
              </svg>
              <div>
                <div className="font-display text-lg font-bold text-white leading-tight font-tabular">
                  {telemetry.sbp}/{telemetry.dbp}
                </div>
                <div className="text-[11px] text-slate-400">mmHg</div>
                <DeltaBadge value={telemetry.bpDeltaPct} />
              </div>
            </div>
          </div>

          {/* Body Temperature */}
          <div className="pl-2.5">
            <div className="flex items-start gap-1.5">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
                <circle cx="11.5" cy="17.5" r="2" fill="currentColor" />
              </svg>
              <div>
                <div className="font-display text-lg font-bold text-white leading-tight font-tabular">
                  {telemetry.temp.toFixed(1)}°C
                </div>
                <div className="text-[11px] text-slate-400">Core</div>
                <DeltaBadge value={telemetry.tempDelta} suffix="°C" />
              </div>
            </div>
          </div>
        </div>

        {/* Live Animated Multi-Gradient Waveform */}
        <div className="mt-2 pt-1">
          <svg viewBox="0 0 320 44" className="w-full h-11 overflow-visible">
            <defs>
              <linearGradient id="liveWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="45%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
              <linearGradient id="liveWaveFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d={`${wavePath} L 320 44 L 0 44 Z`}
              fill="url(#liveWaveFill)"
            />
            <path
              d={wavePath}
              fill="none"
              stroke="url(#liveWaveGrad)"
              strokeWidth="2.4"
              strokeLinecap="round"
              className="drop-shadow-[0_0_8px_rgba(236,72,153,0.45)]"
            />
          </svg>
        </div>
      </div>

      {/* 2. ADRENALINE LEVEL CARD */}
      <div className="hud-panel px-4 py-3">
        <div className="flex items-center gap-2 mb-2">
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-sky-300" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="6" r="2.2" />
            <circle cx="6.5" cy="16" r="2.2" />
            <circle cx="17.5" cy="16" r="2.2" />
            <path d="M10.7 7.8L7.6 14M13.3 7.8L16.4 14M8.7 16h6.6" />
          </svg>
          <span className="font-display text-[14px] font-semibold text-slate-100">
            Adrenaline Level
          </span>
        </div>

        <div className="flex items-end justify-between gap-3">
          <div className="flex-1">
            <div className="font-display text-2xl font-bold text-white leading-none font-tabular mb-2.5">
              {telemetry.adrenaline.toFixed(1)}x
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-800/90 border border-slate-700/70 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 via-orange-400 to-yellow-300 shadow-[0_0_12px_rgba(245,158,11,0.8)] transition-all duration-300"
                style={{ width: `${adrPercent}%` }}
              />
            </div>
          </div>

          {/* Amber Sparkline */}
          <svg viewBox="0 0 120 42" className="w-28 h-10 shrink-0 overflow-visible">
            <defs>
              <linearGradient id="adrFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M2 34 C18 32, 26 22, 42 26 C58 30, 74 10, 90 12 C104 14, 112 28, 118 30 L118 40 L2 40 Z"
              fill="url(#adrFill)"
            />
            <path
              d="M2 34 C18 32, 26 22, 42 26 C58 30, 74 10, 90 12 C104 14, 112 28, 118 30"
              fill="none"
              stroke="#fb923c"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="90" cy="12" r="3" fill="#fde68a" className="drop-shadow-[0_0_6px_#f59e0b]" />
          </svg>
        </div>
      </div>

      {/* 3. BRAIN ACTIVITY HEATMAP CARD */}
      <div className="hud-panel px-4 py-3">
        <div className="flex items-center gap-2 mb-2">
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-cyan-300" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M9.5 4.5a3.5 3.5 0 0 0-3.5 3.5c0 .4.07.8.2 1.16A3.5 3.5 0 0 0 4 12.5c0 1.4.82 2.6 2 3.16V18a2 2 0 0 0 2 2h3V4.5h-1.5zM14.5 4.5a3.5 3.5 0 0 1 3.5 3.5c0 .4-.07.8-.2 1.16A3.5 3.5 0 0 1 20 12.5c0 1.4-.82 2.6-2 3.16V18a2 2 0 0 1-2 2h-3V4.5h1.5z" />
          </svg>
          <span className="font-display text-[14px] font-semibold text-slate-100">
            Brain Activity Heatmap
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          {/* Dynamic Brain Heatmap SVG */}
          <svg viewBox="0 0 130 92" className="w-32 h-22 shrink-0">
            <defs>
              <radialGradient id="heatFocus" cx="35%" cy="42%" r="40%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.4 + telemetry.focus / 160} />
                <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="heatStress" cx="68%" cy="38%" r="36%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity={0.3 + telemetry.stress / 130} />
                <stop offset="55%" stopColor="#f97316" stopOpacity={0.2 + telemetry.stress / 180} />
                <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="heatAlert" cx="56%" cy="66%" r="36%">
                <stop offset="0%" stopColor="#facc15" stopOpacity={0.25 + telemetry.alertness / 170} />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Brain silhouette */}
            <path
              d="M24 52 C14 48 12 32 22 23 C28 13 46 8 62 11 C78 8 98 15 106 29 C114 40 110 56 97 62 C90 66 80 65 73 62 C68 68 65 74 63 82 L50 82 C49 74 47 67 43 63 C34 64 26 60 24 52 Z"
              fill="#0f294a"
              stroke="#38bdf8"
              strokeWidth="1.5"
            />
            {/* Thermal layers */}
            <path
              d="M24 52 C14 48 12 32 22 23 C28 13 46 8 62 11 C78 8 98 15 106 29 C114 40 110 56 97 62 C90 66 80 65 73 62 C68 68 65 74 63 82 L50 82 C49 74 47 67 43 63 C34 64 26 60 24 52 Z"
              fill="url(#heatFocus)"
            />
            <path
              d="M24 52 C14 48 12 32 22 23 C28 13 46 8 62 11 C78 8 98 15 106 29 C114 40 110 56 97 62 C90 66 80 65 73 62 C68 68 65 74 63 82 L50 82 C49 74 47 67 43 63 C34 64 26 60 24 52 Z"
              fill="url(#heatStress)"
            />
            <path
              d="M24 52 C14 48 12 32 22 23 C28 13 46 8 62 11 C78 8 98 15 106 29 C114 40 110 56 97 62 C90 66 80 65 73 62 C68 68 65 74 63 82 L50 82 C49 74 47 67 43 63 C34 64 26 60 24 52 Z"
              fill="url(#heatAlert)"
            />
            {/* Gyri network lines */}
            <path
              d="M32 34c8-5 16 1 24-3M28 46c10 2 18-4 28-1M66 24c10-2 16 5 26 3M64 40c12 3 22-4 32 0M54 54c10-3 18 2 28-1"
              fill="none"
              stroke="#bae6fd"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.55"
            />
          </svg>

          {/* Metrics Legend */}
          <div className="flex-1 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-200">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
                Focus
              </span>
              <span className="font-semibold text-white font-tabular">{telemetry.focus}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-200">
                <span className="w-2.5 h-2.5 rounded-full bg-orange-500 shadow-[0_0_8px_#f97316]" />
                Stress
              </span>
              <span className="font-semibold text-white font-tabular">{telemetry.stress}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-200">
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 shadow-[0_0_8px_#facc15]" />
                Alertness
              </span>
              <span className="font-semibold text-white font-tabular">{telemetry.alertness}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. BODY TEMPERATURE TREND CARD */}
      <div className="hud-panel px-4 py-3">
        <div className="flex items-center gap-2 mb-1.5">
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-cyan-300" fill="none" stroke="currentColor" strokeWidth="1.9">
            <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
          </svg>
          <span className="font-display text-[14px] font-semibold text-slate-100">
            Body Temperature Trend
          </span>
        </div>

        <div className="relative">
          <svg viewBox="0 0 320 76" className="w-full h-20 overflow-visible">
            <defs>
              <linearGradient id="tempTrendFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Horizontal Grid Lines & Axis Labels */}
            {[
              { label: '38.0°', y: 18 },
              { label: '37.0°', y: 38 },
              { label: '36.0°', y: 58 },
            ].map((row) => (
              <g key={row.label}>
                <text x="0" y={row.y + 3} fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                  {row.label}
                </text>
                <line
                  x1="34"
                  y1={row.y}
                  x2="314"
                  y2={row.y}
                  stroke="rgba(56,189,248,0.12)"
                  strokeWidth="1"
                />
              </g>
            ))}

            {/* Shaded Area + Cyan Curve */}
            <path d={tempAreaD} fill="url(#tempTrendFill)" />
            <path
              d={tempLineD}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.2"
              strokeLinecap="round"
              className="drop-shadow-[0_0_8px_rgba(56,189,248,0.65)]"
            />

            {/* Highlighted Current Point & Badge */}
            <circle
              cx={focusPt.x}
              cy={focusPt.y}
              r="3.8"
              fill="#fbbf24"
              stroke="#fff"
              strokeWidth="1.2"
            />
          </svg>

          <div className="absolute right-2 top-3 px-2 py-0.5 rounded-md bg-amber-500/20 border border-amber-400/45 text-amber-200 text-xs font-semibold font-tabular shadow-[0_0_12px_rgba(245,158,11,0.25)]">
            {telemetry.temp.toFixed(1)}°C
          </div>
        </div>
      </div>
    </div>
  );
}
