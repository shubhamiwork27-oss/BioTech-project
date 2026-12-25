const NAV_TABS = [
  { id: 'simulation', label: 'Simulation' },
  { id: 'anatomy', label: 'Anatomy' },
  { id: 'insights', label: 'Insights' },
  { id: 'history', label: 'History' },
];

export default function HeaderBar({
  activeTab,
  onTabChange,
  profile,
  onOpenProfile,
  simulationMode,
}) {
  return (
    <header className="w-full flex flex-wrap items-center justify-between gap-4 px-4 sm:px-6 pt-4 pb-2 relative z-20">
      {/* Brand Emblem */}
      <button
        type="button"
        onClick={() => onTabChange('simulation')}
        className="flex items-center gap-3.5 text-left group cursor-pointer bg-transparent border-0 p-0 focus:outline-none"
      >
        <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
          {/* Outer glowing ring */}
          <svg
            viewBox="0 0 64 64"
            className="w-12 h-12 animate-spin-slow drop-shadow-[0_0_12px_rgba(34,211,238,0.7)]"
          >
            <defs>
              <linearGradient id="logoRing" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
            <circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke="url(#logoRing)"
              strokeWidth="2.2"
              strokeDasharray="14 6 4 6"
            />
            <circle
              cx="32"
              cy="32"
              r="21"
              fill="rgba(8,22,48,0.85)"
              stroke="rgba(56,189,248,0.45)"
              strokeWidth="1.2"
            />
          </svg>
          {/* Inner neural/vitruvian core */}
          <svg
            viewBox="0 0 32 32"
            className="w-6 h-6 absolute text-cyan-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.95)]"
          >
            <circle cx="16" cy="9" r="3" fill="currentColor" />
            <path
              d="M16 13v9M16 14l-5.5-2.5M16 14l5.5-2.5M16 22l-4 6M16 22l4 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div>
          <div className="font-display text-xl sm:text-2xl font-bold tracking-[0.14em] text-white leading-none group-hover:text-cyan-200 transition-colors">
            BIO-JARVIS
          </div>
          <div className="text-xs sm:text-[13px] text-sky-200/75 tracking-wide mt-1">
            Human Body Simulation AI
          </div>
        </div>
      </button>

      {/* Center Navigation Pill */}
      <nav
        aria-label="Primary sections"
        className="flex items-center gap-1 sm:gap-2 px-2 py-1.5 rounded-full hud-panel border border-sky-400/25 shadow-[0_0_24px_rgba(14,165,233,0.14)]"
      >
        {NAV_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`relative flex items-center gap-2 px-3.5 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border-0 ${
                isActive
                  ? 'text-white bg-gradient-to-b from-sky-400/25 to-cyan-500/10 shadow-[0_0_16px_rgba(34,211,238,0.28)]'
                  : 'text-slate-300/80 hover:text-white hover:bg-white/5 bg-transparent'
              }`}
            >
              {isActive && (
                <span className="w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_8px_#22d3ee]" />
              )}
              <span>{tab.label}</span>
              {isActive && (
                <span className="absolute bottom-0 left-4 right-4 h-[2px] rounded-full bg-gradient-to-r from-transparent via-cyan-300 to-transparent shadow-[0_0_8px_#22d3ee]" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Right Status & Profile */}
      <div className="flex items-center gap-3.5">
        <div className="text-right hidden sm:block">
          <div className="flex items-center justify-end gap-2 text-xs sm:text-sm font-medium text-emerald-300">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400 shadow-[0_0_8px_#10b981]" />
            </span>
            <span>System Online</span>
            <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-400/25">
              {simulationMode}
            </span>
          </div>
          <div className="text-xs text-slate-400 mt-0.5">{profile.location}</div>
        </div>

        <button
          type="button"
          onClick={onOpenProfile}
          title="Edit Subject Profile"
          className="w-10 h-10 rounded-full hud-panel hud-panel-interactive flex items-center justify-center text-sky-200 hover:text-cyan-200 cursor-pointer"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="8.5" r="3.5" />
            <path d="M5 19.5c1.5-3.3 4.2-5 7-5s5.5 1.7 7 5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
