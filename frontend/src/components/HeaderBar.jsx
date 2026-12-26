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
  aiState,
}) {
  return (
    <header className="bj-header">
      {/* Brand Logo */}
      <button
        type="button"
        onClick={() => onTabChange('simulation')}
        className="bj-brand"
      >
        <div className="bj-brand__emblem">
          <svg
            viewBox="0 0 48 48"
            width="36"
            height="36"
            className="bj-spin-slow"
            aria-hidden="true"
          >
            <circle
              cx="24"
              cy="24"
              r="21"
              fill="none"
              stroke="#22d3ee"
              strokeWidth="1.6"
              strokeDasharray="10 5 3 5"
              opacity="0.85"
            />
            <circle
              cx="24"
              cy="24"
              r="15"
              fill="rgba(6, 16, 36, 0.9)"
              stroke="#38bdf8"
              strokeWidth="1"
              opacity="0.55"
            />
          </svg>
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            style={{ position: 'absolute', color: '#67e8f9' }}
            aria-hidden="true"
          >
            <circle cx="12" cy="6.5" r="2.2" fill="currentColor" />
            <path
              d="M12 9.5v6.5M12 10.5l-4-1.8M12 10.5l4-1.8M12 16l-3 4.5M12 16l3 4.5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div>
          <div className="bj-brand__title">BIO-JARVIS</div>
          <div className="bj-brand__sub">Human Body Simulation AI</div>
        </div>
      </button>

      {/* Center Navigation */}
      <nav aria-label="Primary workspace navigation" className="bj-nav">
        {NAV_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`bj-nav__btn ${isActive ? 'bj-nav__btn--active' : ''}`}
            >
              {isActive && <span className="bj-nav__dot" aria-hidden="true" />}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Right System & AI Status + Compact User Settings */}
      <div className="bj-header__right">
        <div className="bj-status-group">
          <div className="bj-status-pill" title="Telemetry Connection">
            <span className="bj-status-dot" aria-hidden="true" />
            <span>LINK ONLINE</span>
            <span style={{ color: '#64748b' }}>|</span>
            <span style={{ color: '#94a3b8' }}>{profile.location}</span>
          </div>

          <div className="bj-status-pill" title="AI Operational State">
            <span style={{ color: '#22d3ee' }}>AI:</span>
            <span style={{ textTransform: 'uppercase', fontWeight: 600 }}>{aiState}</span>
            <span style={{ color: '#64748b' }}>•</span>
            <span style={{ color: '#7dd3fc' }}>{simulationMode}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenProfile}
          title="Subject Profile & Settings"
          aria-label="Subject Profile and Settings"
          className="bj-icon-btn"
        >
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="8.5" r="3.2" />
            <path d="M5.5 19.5c1.4-3 3.9-4.5 6.5-4.5s5.1 1.5 6.5 4.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
