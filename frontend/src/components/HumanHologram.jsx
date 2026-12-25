export default function HumanHologram({
  telemetry,
  scenario,
  activeSystems,
  selectedOrgan,
  onSelectOrgan,
  isPlaying,
}) {
  const showNervous = activeSystems.includes('nervous');
  const showCardio = activeSystems.includes('cardiovascular');
  const showResp = activeSystems.includes('respiratory');
  const showDigestive = activeSystems.includes('digestive');
  const showEndocrine = activeSystems.includes('endocrine');

  const beatDuration = `${Math.max(0.32, 60 / telemetry.hr).toFixed(2)}s`;
  const breathDuration = `${Math.max(1.4, 60 / telemetry.resp).toFixed(2)}s`;

  const hotspots = [
    { id: 'brain', label: 'Brain', x: 130, y: 42, metric: scenario.brainStatus },
    { id: 'lungs', label: 'Lungs', x: 102, y: 146, metric: `${telemetry.resp} /min` },
    { id: 'heart', label: 'Heart', x: 136, y: 152, metric: `${telemetry.hr} BPM` },
    { id: 'dna', label: 'Adrenal / DNA', x: 130, y: 224, metric: `${telemetry.adrenaline}x ADR` },
  ];

  const activeHotspot = hotspots.find((h) => h.id === selectedOrgan);

  return (
    <div className="relative flex flex-col items-center justify-center w-full h-full min-h-[460px] select-none">
      {/* Ambient Radial Aura */}
      <div
        className="absolute w-[340px] h-[340px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(34,211,238,0.18) 0%, rgba(59,130,246,0.08) 48%, transparent 72%)',
        }}
      />

      {/* Rotating HUD Target Rings Behind Body */}
      <svg
        viewBox="0 0 400 400"
        className="absolute w-[340px] sm:w-[390px] h-[340px] sm:h-[390px] pointer-events-none opacity-65"
      >
        <g className="animate-spin-slow" style={{ transformOrigin: '200px 200px' }}>
          <circle
            cx="200"
            cy="200"
            r="176"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1"
            strokeDasharray="18 10 4 10"
            opacity="0.4"
          />
          <circle
            cx="200"
            cy="200"
            r="156"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="2"
            strokeDasharray="48 28 12 24"
            opacity="0.55"
          />
        </g>
        <g className="animate-spin-reverse" style={{ transformOrigin: '200px 200px' }}>
          <circle
            cx="200"
            cy="200"
            r="134"
            fill="none"
            stroke="#60a5fa"
            strokeWidth="1.2"
            strokeDasharray="6 6"
            opacity="0.45"
          />
          <path
            d="M 200 48 A 152 152 0 0 1 352 200"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d="M 200 352 A 152 152 0 0 1 48 200"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.45"
          />
        </g>
      </svg>

      {/* Main Anatomical Hologram Container */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Laser scanline sweep */}
        <div
          className={`absolute left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-cyan-300 to-transparent shadow-[0_0_12px_#22d3ee] pointer-events-none z-20 ${
            isPlaying ? 'animate-scan' : 'opacity-0'
          }`}
        />

        <svg
          viewBox="0 0 260 475"
          className="w-[240px] sm:w-[270px] h-[420px] sm:h-[455px] drop-shadow-[0_0_18px_rgba(34,211,238,0.35)]"
        >
          <defs>
            <linearGradient id="bodyShell" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.42" />
              <stop offset="40%" stopColor="#3b82f6" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.34" />
            </linearGradient>
            <linearGradient id="organHeat" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fda4af" />
              <stop offset="55%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#ea580c" />
            </linearGradient>
            <linearGradient id="gutGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fdba74" />
              <stop offset="100%" stopColor="#c2410c" />
            </linearGradient>
            <radialGradient id="jointGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.95" />
              <stop offset="60%" stopColor="#22d3ee" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
            </radialGradient>
            <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer Holographic Human Body Silhouette */}
          <path
            d="
              M130 14
              C117 14 109 24 109 38
              C109 50 115 58 120 62
              L118 72
              C101 76 80 84 72 97
              C64 111 56 146 47 180
              L35 224
              C32 232 38 238 44 234
              L56 205
              L67 166
              L78 130
              L84 130
              L86 190
              L82 236
              C78 278 82 325 89 362
              L93 434
              L85 450
              C85 456 96 458 104 454
              L111 436
              L116 355
              L124 274
              L130 264
              L136 274
              L144 355
              L149 436
              L156 454
              C164 458 175 456 175 450
              L167 434
              L171 362
              C178 325 182 278 178 236
              L174 190
              L176 130
              L182 130
              L193 166
              L204 205
              L216 234
              C222 238 228 232 225 224
              L213 180
              C204 146 196 111 188 97
              C180 84 159 76 142 72
              L140 62
              C145 58 151 50 151 38
              C151 24 143 14 130 14 Z
            "
            fill="url(#bodyShell)"
            stroke="#67e8f9"
            strokeWidth="1.6"
            opacity="0.92"
          />

          {/* Subtle Holographic Contour Ribs & Pelvis */}
          <g stroke="#38bdf8" strokeWidth="0.9" fill="none" opacity="0.28">
            <ellipse cx="130" cy="126" rx="34" ry="18" />
            <ellipse cx="130" cy="144" rx="36" ry="18" />
            <ellipse cx="130" cy="162" rx="32" ry="16" />
            <path d="M100 232 Q130 256 160 232" strokeWidth="1.5" />
          </g>

          {/* Joint Glow Nodes (Shoulders, Knees, Ankles) */}
          <g>
            <circle cx="84" cy="102" r="10" fill="url(#jointGlow)" />
            <circle cx="176" cy="102" r="10" fill="url(#jointGlow)" />
            <circle cx="104" cy="348" r="13" fill="url(#jointGlow)" />
            <circle cx="156" cy="348" r="13" fill="url(#jointGlow)" />
          </g>

          {/* NERVOUS SYSTEM LAYER */}
          <g
            className="transition-opacity duration-500"
            opacity={showNervous ? 1 : 0.12}
          >
            {/* Brain */}
            <ellipse
              cx="130"
              cy="34"
              rx="14"
              ry="12"
              fill={selectedOrgan === 'brain' ? '#f472b6' : '#38bdf8'}
              opacity={selectedOrgan === 'brain' ? 0.95 : 0.72}
              filter="url(#softGlow)"
            />
            <path
              d="M122 30c4-3 12-3 16 0M120 36c6 2 14 2 20 0"
              stroke="#e0f2fe"
              strokeWidth="1.1"
              fill="none"
            />
            {/* Spinal Cord & Nerve Branches */}
            <path
              d="M130 46 V246"
              stroke="#67e8f9"
              strokeWidth="2"
              strokeDasharray="3 2"
              opacity="0.85"
            />
            <path
              d="M130 82 L84 102 L60 170 L45 220 M130 82 L176 102 L200 170 L215 220 M130 242 L106 348 L100 432 M130 242 L154 348 L160 432"
              stroke="#38bdf8"
              strokeWidth="1.1"
              fill="none"
              opacity="0.55"
            />
          </g>

          {/* RESPIRATORY LAYER (Lungs) */}
          <g
            className="transition-opacity duration-500"
            opacity={showResp ? 0.95 : 0.1}
          >
            <path d="M130 78 V124" stroke="#93c5fd" strokeWidth="3.2" strokeLinecap="round" />
            <g style={{ '--breath-duration': breathDuration }} className="animate-breathe">
              {/* Right Lung */}
              <path
                d="M126 112 C112 114 96 128 94 156 C93 171 102 178 115 176 C123 174 126 165 126 154 Z"
                fill="url(#organHeat)"
                opacity={selectedOrgan === 'lungs' ? 0.96 : 0.72}
                stroke="#fda4af"
                strokeWidth="1"
              />
              {/* Left Lung */}
              <path
                d="M134 112 C148 114 164 128 166 156 C167 171 158 178 145 176 C137 174 134 165 134 154 Z"
                fill="url(#organHeat)"
                opacity={selectedOrgan === 'lungs' ? 0.96 : 0.72}
                stroke="#fda4af"
                strokeWidth="1"
              />
            </g>
          </g>

          {/* CARDIOVASCULAR LAYER (Heart + Arterial / Venous Tree) */}
          <g
            className="transition-opacity duration-500"
            opacity={showCardio ? 1 : 0.1}
          >
            {/* Arteries (Red/Pink) */}
            <path
              d="M130 62 V136 M130 92 L85 104 L62 172 L46 222 M130 92 L175 104 L198 172 L214 222 M130 156 V246 L106 346 L100 434 M130 246 L154 346 L160 434"
              stroke="#fb7185"
              strokeWidth="1.9"
              fill="none"
              opacity="0.82"
            />
            {/* Veins (Cyan/Blue) */}
            <path
              d="M126 62 V136 M126 95 L88 108 L66 174 L50 222 M134 95 L172 108 L194 174 L210 222 M126 248 L110 348 L104 434 M134 248 L150 348 L156 434"
              stroke="#38bdf8"
              strokeWidth="1.4"
              fill="none"
              opacity="0.72"
            />

            {/* Beating Heart */}
            <g style={{ '--beat-duration': beatDuration }} className="animate-heartbeat">
              <path
                d="M133 135 c-4-4-11-2-12 5 c-1 8 6 15 13 20 c7-5 14-12 12-19 c-1-6-7-8-11-5 z"
                fill="#f43f5e"
                stroke="#fecdd3"
                strokeWidth="1.2"
                filter="url(#softGlow)"
              />
            </g>
          </g>

          {/* DIGESTIVE LAYER (Stomach & Intestines) */}
          <g
            className="transition-opacity duration-500"
            opacity={showDigestive ? 0.92 : 0.08}
          >
            {/* Stomach */}
            <path
              d="M128 180 C142 178 152 188 148 198 C144 206 126 208 118 200 C114 195 119 182 128 180 Z"
              fill="url(#gutGrad)"
              opacity="0.85"
            />
            {/* Coiled Intestines */}
            <path
              d="M108 212 C108 204 152 204 152 214 C152 222 108 220 108 228 C108 236 152 234 152 242 C152 250 112 248 116 258"
              fill="none"
              stroke="#fb923c"
              strokeWidth="7.5"
              strokeLinecap="round"
              opacity="0.78"
            />
            <path
              d="M108 212 C108 204 152 204 152 214 C152 222 108 220 108 228 C108 236 152 234 152 242 C152 250 112 248 116 258"
              fill="none"
              stroke="#fed7aa"
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity="0.55"
            />
          </g>

          {/* ENDOCRINE / ADRENAL MARKERS */}
          {showEndocrine && (
            <g opacity="0.9">
              <circle cx="114" cy="196" r="4" fill="#fbbf24" filter="url(#softGlow)" />
              <circle cx="146" cy="196" r="4" fill="#fbbf24" filter="url(#softGlow)" />
              <circle cx="130" cy="70" r="3.5" fill="#10b981" filter="url(#softGlow)" />
            </g>
          )}

          {/* Interactive Clickable Hotspots */}
          {hotspots.map((spot) => {
            const active = selectedOrgan === spot.id;
            return (
              <g
                key={spot.id}
                onClick={() => onSelectOrgan(active ? null : spot.id)}
                className="cursor-pointer"
              >
                <circle
                  cx={spot.x}
                  cy={spot.y}
                  r={active ? 14 : 11}
                  fill="transparent"
                />
                <circle
                  cx={spot.x}
                  cy={spot.y}
                  r={active ? 7 : 4.5}
                  fill={active ? '#22d3ee' : 'rgba(56,189,248,0.55)'}
                  stroke="#ecfeff"
                  strokeWidth="1.2"
                  className={active ? 'animate-pulse' : ''}
                />
              </g>
            );
          })}
        </svg>

        {/* Holographic Projection Pedestal */}
        <div className="relative -mt-6 w-64 sm:w-72 h-14 flex items-center justify-center pointer-events-none">
          {/* Vertical projection curtains */}
          <div
            className="absolute bottom-5 w-48 h-28 opacity-40"
            style={{
              background:
                'linear-gradient(180deg, transparent 0%, rgba(34,211,238,0.22) 70%, rgba(56,189,248,0.55) 100%)',
              clipPath: 'polygon(14% 0%, 86% 0%, 100% 100%, 0% 100%)',
            }}
          />
          {/* Outer Pedestal Ring */}
          <div className="w-64 h-12 rounded-[100%] border-2 border-cyan-400/75 bg-cyan-500/10 shadow-[0_0_32px_rgba(34,211,238,0.55),inset_0_0_20px_rgba(34,211,238,0.35)] flex items-center justify-center">
            <div className="w-48 h-8 rounded-[100%] border border-sky-300/70 bg-sky-400/15 flex items-center justify-center">
              <div className="w-32 h-4 rounded-[100%] bg-cyan-300/35 blur-[2px]" />
            </div>
          </div>
        </div>
      </div>

      {/* Selected Organ Floating HUD Inspector */}
      {activeHotspot && (
        <div className="absolute top-2 right-2 sm:right-4 z-30 hud-panel px-3.5 py-2.5 max-w-[230px] border-cyan-400/55 shadow-[0_0_20px_rgba(34,211,238,0.25)]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-cyan-300 uppercase tracking-wider">
              {activeHotspot.label}
            </span>
            <button
              type="button"
              onClick={() => onSelectOrgan(null)}
              className="text-slate-400 hover:text-white text-xs bg-transparent border-0 cursor-pointer p-0"
            >
              ✕
            </button>
          </div>
          <div className="text-sm font-bold text-white mt-0.5">{activeHotspot.metric}</div>
          <p className="text-[11px] text-slate-300 leading-snug mt-1 m-0">
            {scenario.organNotes[activeHotspot.id]}
          </p>
        </div>
      )}
    </div>
  );
}
