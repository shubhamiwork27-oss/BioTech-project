import { useEffect, useState } from 'react';

function DeltaTag({ value, suffix = '%' }) {
  if (value === 0) {
    return (
      <span className="bj-mono" style={{ fontSize: 9.5, color: '#64748b' }}>
        BASE
      </span>
    );
  }
  const isUp = value > 0;
  return (
    <span
      className="bj-mono"
      style={{
        fontSize: 9.5,
        color: isUp ? '#34d399' : '#38bdf8',
      }}
    >
      {isUp ? `+${value}` : value}
      {suffix}
    </span>
  );
}

export default function RightTelemetry({ telemetry, isPlaying }) {
  const [waveTick, setWaveTick] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;
    const interval = setInterval(() => {
      setWaveTick((t) => (t + 1) % 360);
    }, isPlaying ? 65 : 110);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const amp = Math.min(13, 5.5 + (telemetry.hr - 55) * 0.1);
  const freq = 0.055 + (telemetry.hr - 60) * 0.0005;
  const phase = waveTick * 0.14;
  const pts = [];
  for (let x = 0; x <= 300; x += 10) {
    const y =
      16 +
      Math.sin(x * freq - phase) * amp * 0.72 +
      Math.cos(x * freq * 1.85 - phase * 1.2) * amp * 0.3;
    pts.push(`${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)}`);
  }
  const wavePath = pts.join(' ');

  const adrPct = Math.min(100, Math.max(8, (telemetry.adrenaline / 5.5) * 100));

  const minT = 35.5;
  const maxT = 39.5;
  const tempCoords = telemetry.tempSeries.map((val, idx) => {
    const x = 34 + idx * 42;
    const clamped = Math.min(maxT, Math.max(minT, val));
    const y = 46 - ((clamped - minT) / (maxT - minT)) * 38;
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
  const tempAreaD = `${tempLineD} L ${tempCoords[tempCoords.length - 1].x} 52 L ${tempCoords[0].x} 52 Z`;
  const focusPt = tempCoords[5];

  return (
    <aside className="bj-right-col" aria-label="Biological Intelligence">
      {/* Explicit Simulation Preview Disclaimer */}
      <div className="bj-right-banner">
        <span>BIOLOGICAL INTELLIGENCE</span>
        <span className="bj-demo-tag">SIMULATION PREVIEW</span>
      </div>

      {/* 1. LIVE VITAL SIGNS */}
      <section className="bj-panel bj-metric-card">
        <div className="bj-panel-head" style={{ paddingBottom: 4 }}>
          <h2 className="bj-panel-title" style={{ fontSize: 11.5 }}>
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#22d3ee" strokeWidth="2">
              <path d="M2 12h4l2.5-6 4 12 2.5-6H22" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Live Vital Signs</span>
          </h2>
          <span className="bj-mono" style={{ fontSize: 9.5, color: '#34d399' }}>
            ● {isPlaying ? 'ACTIVE' : 'LOCKED'}
          </span>
        </div>

        <div className="bj-vitals-grid">
          <div className="bj-vital-cell">
            <div className="bj-vital-val" style={{ color: '#fda4af' }}>{telemetry.hr}</div>
            <div className="bj-vital-label">BPM</div>
            <DeltaTag value={telemetry.hrDeltaPct} />
          </div>
          <div className="bj-vital-cell">
            <div className="bj-vital-val">
              {telemetry.sbp}/{telemetry.dbp}
            </div>
            <div className="bj-vital-label">mmHg</div>
            <DeltaTag value={telemetry.bpDeltaPct} />
          </div>
          <div className="bj-vital-cell">
            <div className="bj-vital-val" style={{ color: '#7dd3fc' }}>{telemetry.resp}</div>
            <div className="bj-vital-label">Resp /m</div>
            <span className="bj-mono" style={{ fontSize: 9.5, color: '#94a3b8' }}>
              {telemetry.spo2}% O2
            </span>
          </div>
          <div className="bj-vital-cell">
            <div className="bj-vital-val">{telemetry.temp.toFixed(1)}°</div>
            <div className="bj-vital-label">Temp °C</div>
            <DeltaTag value={telemetry.tempDelta} suffix="°" />
          </div>
        </div>

        <svg viewBox="0 0 300 32" style={{ width: '100%', height: 28, display: 'block' }}>
          <defs>
            <linearGradient id="bjWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <path
            d={wavePath}
            fill="none"
            stroke="url(#bjWaveGrad)"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      </section>

      {/* 2. ADRENALINE RESPONSE */}
      <section className="bj-panel bj-metric-card">
        <div className="bj-panel-head" style={{ paddingBottom: 4 }}>
          <h2 className="bj-panel-title" style={{ fontSize: 11.5 }}>
            <span>Adrenaline Response</span>
          </h2>
          <span className="bj-mono" style={{ fontSize: 10, color: '#fcd34d' }}>
            {telemetry.adrenaline > 2.2 ? 'ELEVATED' : 'NOMINAL'}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 5 }}>
              <span className="bj-display bj-mono" style={{ fontSize: 20, fontWeight: 700, color: '#f8fafc' }}>
                {telemetry.adrenaline.toFixed(1)}x
              </span>
              <span style={{ fontSize: 10, color: '#94a3b8' }}>baseline</span>
            </div>
            <div
              style={{
                width: '100%',
                height: 7,
                borderRadius: 999,
                background: 'rgba(15, 23, 42, 0.9)',
                border: '1px solid rgba(245, 158, 11, 0.25)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${adrPct}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #ea580c, #f59e0b, #fde047)',
                  transition: 'width 240ms ease',
                }}
              />
            </div>
          </div>

          <svg viewBox="0 0 110 34" style={{ width: 96, height: 32, flexShrink: 0 }}>
            <defs>
              <linearGradient id="bjAdrFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M2 28 C16 26, 26 18, 40 22 C54 25, 68 8, 84 10 C96 12, 102 22, 108 24 L108 32 L2 32 Z"
              fill="url(#bjAdrFill)"
            />
            <path
              d="M2 28 C16 26, 26 18, 40 22 C54 25, 68 8, 84 10 C96 12, 102 22, 108 24"
              fill="none"
              stroke="#fb923c"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="84" cy="10" r="2.6" fill="#fde68a" />
          </svg>
        </div>
      </section>

      {/* 3. BRAIN ACTIVITY HEATMAP */}
      <section className="bj-panel bj-metric-card">
        <div className="bj-panel-head" style={{ paddingBottom: 4 }}>
          <h2 className="bj-panel-title" style={{ fontSize: 11.5 }}>
            <span>Brain Activity</span>
          </h2>
          <span className="bj-mono" style={{ fontSize: 9.5, color: '#7dd3fc' }}>
            CORTICAL MAP
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <svg viewBox="0 0 120 82" style={{ width: 96, height: 64, flexShrink: 0 }}>
            <defs>
              <radialGradient id="bjFocusHeat" cx="35%" cy="42%" r="42%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.35 + telemetry.focus / 160} />
                <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="bjStressHeat" cx="68%" cy="38%" r="36%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity={0.28 + telemetry.stress / 130} />
                <stop offset="60%" stopColor="#f97316" stopOpacity={0.18 + telemetry.stress / 180} />
                <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="bjAlertHeat" cx="56%" cy="66%" r="36%">
                <stop offset="0%" stopColor="#facc15" stopOpacity={0.25 + telemetry.alertness / 170} />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
              </radialGradient>
            </defs>
            <path
              d="M22 46 C13 42 11 28 20 20 C26 11 43 7 58 10 C73 7 91 13 98 26 C106 36 102 50 90 56 C83 59 74 58 68 56 C63 61 60 66 58 74 L46 74 C45 66 43 60 39 57 C31 58 24 54 22 46 Z"
              fill="#0c2342"
              stroke="#38bdf8"
              strokeWidth="1.4"
            />
            <path
              d="M22 46 C13 42 11 28 20 20 C26 11 43 7 58 10 C73 7 91 13 98 26 C106 36 102 50 90 56 C83 59 74 58 68 56 C63 61 60 66 58 74 L46 74 C45 66 43 60 39 57 C31 58 24 54 22 46 Z"
              fill="url(#bjFocusHeat)"
            />
            <path
              d="M22 46 C13 42 11 28 20 20 C26 11 43 7 58 10 C73 7 91 13 98 26 C106 36 102 50 90 56 C83 59 74 58 68 56 C63 61 60 66 58 74 L46 74 C45 66 43 60 39 57 C31 58 24 54 22 46 Z"
              fill="url(#bjStressHeat)"
            />
            <path
              d="M22 46 C13 42 11 28 20 20 C26 11 43 7 58 10 C73 7 91 13 98 26 C106 36 102 50 90 56 C83 59 74 58 68 56 C63 61 60 66 58 74 L46 74 C45 66 43 60 39 57 C31 58 24 54 22 46 Z"
              fill="url(#bjAlertHeat)"
            />
          </svg>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 5, fontSize: 11 }}>
            {[
              { label: 'Focus', val: telemetry.focus, color: '#38bdf8' },
              { label: 'Stress', val: telemetry.stress, color: '#f97316' },
              { label: 'Alertness', val: telemetry.alertness, color: '#facc15' },
            ].map((row) => (
              <div key={row.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#cbd5e1' }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: row.color }} />
                  {row.label}
                </span>
                <span className="bj-mono" style={{ fontWeight: 600, color: '#f8fafc' }}>
                  {row.val}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BODY TEMPERATURE TREND */}
      <section className="bj-panel bj-metric-card">
        <div className="bj-panel-head" style={{ paddingBottom: 4 }}>
          <h2 className="bj-panel-title" style={{ fontSize: 11.5 }}>
            <span>Body Temperature</span>
          </h2>
          <span
            className="bj-mono"
            style={{
              fontSize: 10.5,
              fontWeight: 600,
              color: '#fde68a',
              padding: '1px 6px',
              borderRadius: 4,
              border: '1px solid rgba(245, 158, 11, 0.4)',
              background: 'rgba(245, 158, 11, 0.14)',
            }}
          >
            {telemetry.temp.toFixed(1)}°C
          </span>
        </div>

        <svg viewBox="0 0 300 54" style={{ width: '100%', height: 50, display: 'block', overflow: 'visible' }}>
          <defs>
            <linearGradient id="bjTempFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[
            { label: '38.0°', y: 12 },
            { label: '37.0°', y: 27 },
            { label: '36.0°', y: 42 },
          ].map((g) => (
            <g key={g.label}>
              <text x="0" y={g.y + 3} fill="#64748b" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                {g.label}
              </text>
              <line x1="32" y1={g.y} x2="296" y2={g.y} stroke="rgba(56,189,248,0.12)" strokeWidth="1" />
            </g>
          ))}
          <path d={tempAreaD} fill="url(#bjTempFill)" />
          <path d={tempLineD} fill="none" stroke="#38bdf8" strokeWidth="1.9" strokeLinecap="round" />
          <circle cx={focusPt.x} cy={focusPt.y} r="3.2" fill="#fbbf24" stroke="#fff" strokeWidth="1" />
        </svg>
      </section>
    </aside>
  );
}
