import { useState } from 'react';

export default function HistoryView({
  history,
  activeScenarioId,
  onLoadScenario,
  onDeleteHistoryItem,
  onReturnToSimulation,
}) {
  const [query, setQuery] = useState('');

  const filtered = history.filter(
    (item) =>
      item.scenario.title.toLowerCase().includes(query.toLowerCase()) ||
      item.scenario.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bj-subview">
      <div style={{ maxWidth: 1220, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h1 className="bj-display" style={{ margin: 0, fontSize: 22, color: '#f8fafc' }}>
              Simulation History Log
            </h1>
            <p style={{ margin: '3px 0 0', fontSize: 12.5, color: '#94a3b8' }}>
              Local browser session memory — reload any past biological simulation into the HUD.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter simulations..."
              className="bj-select"
              style={{ width: 200 }}
            />
            <button
              type="button"
              onClick={onReturnToSimulation}
              className="bj-chip-btn bj-chip-btn--active"
              style={{ padding: '6px 14px', fontSize: 12 }}
            >
              ← Back to Command HUD
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 12 }}>
          {filtered.map((entry) => {
            const peak = entry.scenario.keyframes[2];
            const isCurrent = entry.scenario.id === activeScenarioId;
            return (
              <div
                key={entry.runId}
                className={`bj-panel ${isCurrent ? 'bj-panel--active' : ''}`}
                style={{ padding: 14, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10 }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span className="bj-status-pill" style={{ color: '#22d3ee' }}>
                      {entry.scenario.category}
                    </span>
                    <span className="bj-mono" style={{ fontSize: 10.5, color: '#64748b' }}>
                      {entry.timestamp}
                    </span>
                  </div>
                  <h3 className="bj-display" style={{ margin: '10px 0 4px', fontSize: 15, color: '#f8fafc' }}>
                    {entry.scenario.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 12, color: '#94a3b8', lineHeight: 1.45 }}>
                    {entry.scenario.insight}
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(56,189,248,0.14)', paddingTop: 10 }}>
                  <div className="bj-mono" style={{ fontSize: 11, color: '#cbd5e1' }}>
                    Peak {peak.hr} BPM • {peak.temp.toFixed(1)}°C • {peak.adrenaline.toFixed(1)}x ADR
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {history.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onDeleteHistoryItem(entry.runId)}
                        className="bj-chip-btn"
                      >
                        Remove
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onLoadScenario(entry.scenario)}
                      className="bj-chip-btn bj-chip-btn--active"
                    >
                      {isCurrent ? 'Active' : 'Load Run'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
