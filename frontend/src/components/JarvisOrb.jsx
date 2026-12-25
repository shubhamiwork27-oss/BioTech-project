const EQ_HEIGHTS = [0.35, 0.7, 0.45, 0.95, 0.6, 1.0, 0.55, 0.85, 0.4, 0.75, 0.35];

export default function JarvisOrb({ message, isPlaying, isListening }) {
  return (
    <div className="flex items-end gap-3 pt-2">
      {/* Holographic Orb + Pedestal + Equalizer */}
      <div className="flex flex-col items-center shrink-0">
        <div className="relative w-24 h-24 flex items-center justify-center animate-float">
          {/* Ambient glow */}
          <div
            className={`absolute inset-1 rounded-full blur-xl transition-opacity duration-500 ${
              isListening
                ? 'bg-pink-500/45 opacity-100'
                : 'bg-cyan-400/35 opacity-85'
            }`}
          />

          {/* Orbiting Ring 1 */}
          <div
            className="absolute inset-0 rounded-full border border-cyan-300/60 shadow-[0_0_12px_rgba(34,211,238,0.45)]"
            style={{ animation: 'orbRing1 7s linear infinite' }}
          />
          {/* Orbiting Ring 2 */}
          <div
            className="absolute inset-1 rounded-full border border-indigo-400/55 shadow-[0_0_12px_rgba(129,140,248,0.45)]"
            style={{ animation: 'orbRing2 5.5s linear infinite' }}
          />

          {/* Core Glowing Sphere */}
          <div
            className="relative w-14 h-14 rounded-full overflow-hidden border border-cyan-200/70 shadow-[0_0_24px_rgba(34,211,238,0.75),inset_0_0_18px_rgba(255,255,255,0.5)]"
            style={{
              background:
                'radial-gradient(circle at 35% 32%, #e0f2fe 0%, #38bdf8 30%, #6366f1 68%, #0f172a 100%)',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-cyan-200/35 to-white/50 animate-spin-slow" />
          </div>
        </div>

        {/* Pedestal Ring */}
        <div className="w-20 h-3 -mt-2 rounded-[100%] border border-cyan-400/60 bg-cyan-400/15 shadow-[0_0_16px_rgba(34,211,238,0.5)]" />

        {/* Audio Waveform Equalizer */}
        <div className="flex items-center justify-center gap-[3px] h-5 mt-2">
          {EQ_HEIGHTS.map((h, i) => (
            <span
              key={i}
              className="w-[2.5px] rounded-full bg-gradient-to-t from-sky-500 to-cyan-200"
              style={{
                height: `${Math.round(h * 18)}px`,
                animation: `eqBar ${isPlaying || isListening ? 0.55 + (i % 4) * 0.14 : 1.5 + (i % 3) * 0.25}s ease-in-out infinite`,
                animationDelay: `${i * 0.08}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Speech Bubble */}
      <div className="relative hud-panel px-3.5 py-3 mb-7 flex-1 min-w-0 border-sky-400/30">
        {/* Pointer tail */}
        <span
          className="absolute -left-2 bottom-4 w-3 h-3 rotate-45 border-l border-b border-sky-400/30 bg-[#0b162f]"
          aria-hidden="true"
        />
        <p className="text-[12.5px] leading-relaxed text-slate-100 m-0">
          {message}
        </p>
      </div>
    </div>
  );
}
