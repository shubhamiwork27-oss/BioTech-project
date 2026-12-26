import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import AnatomyView from './components/AnatomyView';
import BottomDeck from './components/BottomDeck';
import HeaderBar from './components/HeaderBar';
import HistoryView from './components/HistoryView';
import InsightsView from './components/InsightsView';
import JarvisOrb from './components/JarvisOrb';
import RightTelemetry from './components/RightTelemetry';
import SimulationControls from './components/SimulationControls';
import {
  BODY_SYSTEMS,
  DEFAULT_PROFILE,
  PRESET_SCENARIOS,
  buildScenarioFromPrompt,
  buildTimelineSeries,
  computeTelemetry,
} from './data/simulationEngine';

const HumanDigitalTwin3D = lazy(() => import('./components/HumanDigitalTwin3D'));
const STORAGE_KEY = 'bio_jarvis_history_v1';

function getInitialHistory() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return [
    { runId: 'seed-1', timestamp: 'Today • 17:08', scenario: PRESET_SCENARIOS[0] },
    { runId: 'seed-2', timestamp: 'Today • 16:40', scenario: PRESET_SCENARIOS[1] },
    { runId: 'seed-3', timestamp: 'Today • 15:15', scenario: PRESET_SCENARIOS[2] },
  ];
}

export default function App() {
  const [activeTab, setActiveTab] = useState('simulation');
  const [activeDrawer, setActiveDrawer] = useState('profile');
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [activeSystems, setActiveSystems] = useState(BODY_SYSTEMS.map((s) => s.id));
  const [simulationMode, setSimulationMode] = useState('Real-time');
  const [intensity, setIntensity] = useState(1.0);
  const [durationMin, setDurationMin] = useState(9);

  const [scenario, setScenario] = useState(PRESET_SCENARIOS[0]);
  const [timelineIndex, setTimelineIndex] = useState(7); // Peak Response (68% progress)
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedOrgan, setSelectedOrgan] = useState(null);
  const [aiState, setAiState] = useState('idle'); // 'idle' | 'listening' | 'thinking' | 'speaking'
  const [jarvisMessage, setJarvisMessage] = useState(
    "BIO-JARVIS online. Select an organ or describe any biological scenario below."
  );
  const [history, setHistory] = useState(getInitialHistory);

  const aiTimerRef = useRef([]);

  const clearAiTimers = () => {
    aiTimerRef.current.forEach((id) => clearTimeout(id));
    aiTimerRef.current = [];
  };

  useEffect(() => () => clearAiTimers(), []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(0, 20)));
    } catch {
      // ignore storage quota errors
    }
  }, [history]);

  const effectiveIntensity =
    simulationMode === 'Stress Test' ? Math.min(1.8, intensity * 1.25) : intensity;

  const timelineData = useMemo(
    () => buildTimelineSeries(scenario, effectiveIntensity, profile),
    [scenario, effectiveIntensity, profile]
  );

  const currentProgress = timelineData[timelineIndex]?.progress ?? 68;

  const telemetry = useMemo(
    () => computeTelemetry(scenario, currentProgress, effectiveIntensity, profile),
    [scenario, currentProgress, effectiveIntensity, profile]
  );

  // Playback loop stepping cleanly across ActivityRibbon timeline points
  useEffect(() => {
    if (!isPlaying) return undefined;
    const stepMs = simulationMode === 'Accelerated' ? 420 : 950;
    const timer = setInterval(() => {
      setTimelineIndex((prev) => {
        if (prev >= timelineData.length - 1) {
          setIsPlaying(false);
          setAiState('idle');
          return prev;
        }
        return prev + 1;
      });
    }, stepMs);
    return () => clearInterval(timer);
  }, [isPlaying, simulationMode, timelineData.length]);

  const handleToggleSystem = (systemId) => {
    setActiveSystems((prev) =>
      prev.includes(systemId)
        ? prev.filter((id) => id !== systemId)
        : [...prev, systemId]
    );
  };

  const handleSelectOrgan = (organId) => {
    setSelectedOrgan(organId);
    if (organId && scenario.organNotes[organId]) {
      clearAiTimers();
      setAiState('speaking');
      setJarvisMessage(scenario.organNotes[organId]);
      aiTimerRef.current.push(
        setTimeout(() => {
          setAiState('idle');
        }, 3200)
      );
    } else if (!organId) {
      setAiState('idle');
    }
  };

  const launchScenario = (nextScenario) => {
    clearAiTimers();
    setScenario(nextScenario);
    setSelectedOrgan(null);
    setActiveTab('simulation');
    setAiState('thinking');
    setJarvisMessage(`Modeling "${nextScenario.title}" across physiological systems…`);

    aiTimerRef.current.push(
      setTimeout(() => {
        setAiState('speaking');
        setJarvisMessage(nextScenario.jarvisReply);
        setTimelineIndex(1);
        setIsPlaying(true);

        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        setHistory((prev) => [
          {
            runId: `run-${Date.now()}`,
            timestamp: `Today • ${hh}:${mm}`,
            scenario: nextScenario,
          },
          ...prev.filter((item) => item.scenario.title !== nextScenario.title),
        ]);
      }, 650)
    );

    aiTimerRef.current.push(
      setTimeout(() => {
        setAiState('idle');
      }, 4200)
    );
  };

  const handleSubmitPrompt = (text) => {
    const custom = buildScenarioFromPrompt(text);
    launchScenario(custom);
  };

  const handleDictateCapture = () =>
    new Promise((resolve) => {
      clearAiTimers();
      setAiState('listening');
      setJarvisMessage('Listening for biological scenario…');

      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRec) {
        try {
          const recognition = new SpeechRec();
          recognition.lang = 'en-US';
          recognition.interimResults = false;
          recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setAiState('idle');
            resolve(transcript);
          };
          recognition.onerror = () => {
            setAiState('idle');
            resolve('');
          };
          recognition.onend = () => {
            setAiState((s) => (s === 'listening' ? 'idle' : s));
          };
          recognition.start();
          return;
        } catch {
          // fallback below
        }
      }

      // Clean demo dictation fallback when browser SpeechRecognition is unavailable
      aiTimerRef.current.push(
        setTimeout(() => {
          setAiState('idle');
          resolve('100m anaerobic sprint with VO2 surge');
        }, 1200)
      );
    });

  const handleOrbClick = () => {
    clearAiTimers();
    if (aiState === 'listening') {
      setAiState('idle');
      setJarvisMessage("BIO-JARVIS standing by. Enter a scenario or select a body system.");
      return;
    }
    setAiState('listening');
    setJarvisMessage('Voice channel ready — use the Prompt Bar mic or type any scenario.');
    aiTimerRef.current.push(setTimeout(() => setAiState('idle'), 2600));
  };

  const handleEffortChange = (level) => {
    const map = { Low: 0.7, Balanced: 0.9, High: 1.0, Detail: 1.2, Max: 1.4 };
    if (map[level]) setIntensity(map[level]);
  };

  const handleReset = () => {
    clearAiTimers();
    setProfile(DEFAULT_PROFILE);
    setActiveSystems(BODY_SYSTEMS.map((s) => s.id));
    setSimulationMode('Real-time');
    setIntensity(1.0);
    setDurationMin(9);
    setScenario(PRESET_SCENARIOS[0]);
    setTimelineIndex(7);
    setIsPlaying(false);
    setSelectedOrgan(null);
    setAiState('idle');
    setJarvisMessage(
      "BIO-JARVIS baseline restored. Select an organ or describe any biological scenario below."
    );
  };

  return (
    <div className="bj-shell">
      <div className="bj-grid-bg" aria-hidden="true" />

      <HeaderBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        profile={profile}
        simulationMode={simulationMode}
        aiState={aiState}
        onOpenProfile={() => {
          setActiveTab('simulation');
          setActiveDrawer('profile');
        }}
      />

      {activeTab === 'simulation' && (
        <main className="bj-workspace">
          {/* 3-Column Command Centre */}
          <div className="bj-columns">
            {/* LEFT PANEL: Simulation Controls + React Bits SignalOrb */}
            <div className="bj-left-col">
              <SimulationControls
                activeDrawer={activeDrawer}
                setActiveDrawer={setActiveDrawer}
                profile={profile}
                setProfile={setProfile}
                activeSystems={activeSystems}
                onToggleSystem={handleToggleSystem}
                simulationMode={simulationMode}
                setSimulationMode={setSimulationMode}
                intensity={intensity}
                setIntensity={setIntensity}
                durationMin={durationMin}
                setDurationMin={setDurationMin}
                scenario={scenario}
                onSelectPreset={launchScenario}
                onReset={handleReset}
              />

              <JarvisOrb
                aiState={aiState}
                message={jarvisMessage}
                onOrbClick={handleOrbClick}
              />
            </div>

            {/* CENTRE PANEL: Lazy-loaded Interactive 3D Human Digital Twin */}
            <Suspense
              fallback={
                <div className="bj-center-stage" style={{ alignItems: 'center', justifyContent: 'center' }}>
                  <div className="bj-mono" style={{ fontSize: 12, color: '#7dd3fc' }}>
                    INITIALIZING 3D ANATOMICAL DIGITAL TWIN…
                  </div>
                </div>
              }
            >
              <HumanDigitalTwin3D
                telemetry={telemetry}
                scenario={scenario}
                activeSystems={activeSystems}
                selectedOrgan={selectedOrgan}
                onSelectOrgan={handleSelectOrgan}
                isPlaying={isPlaying}
              />
            </Suspense>

            {/* RIGHT PANEL: Biological Intelligence */}
            <RightTelemetry telemetry={telemetry} isPlaying={isPlaying} />
          </div>

          {/* BOTTOM DECK: Official React Bits ActivityRibbon + PromptBar */}
          <BottomDeck
            timelineData={timelineData}
            timelineIndex={timelineIndex}
            onSelectTimelineIndex={(idx) => {
              setIsPlaying(false);
              setTimelineIndex(idx);
            }}
            isPlaying={isPlaying}
            onTogglePlay={() => {
              if (timelineIndex >= timelineData.length - 1) setTimelineIndex(0);
              setIsPlaying((p) => !p);
            }}
            isThinking={aiState === 'thinking'}
            onStopThinking={() => {
              clearAiTimers();
              setIsPlaying(false);
              setAiState('idle');
            }}
            onSubmitPrompt={handleSubmitPrompt}
            onSelectPreset={launchScenario}
            onReset={handleReset}
            onDictateCapture={handleDictateCapture}
            onEffortChange={handleEffortChange}
          />
        </main>
      )}

      {activeTab === 'anatomy' && (
        <AnatomyView
          telemetry={telemetry}
          scenario={scenario}
          activeSystems={activeSystems}
          onToggleSystem={handleToggleSystem}
          onReturnToSimulation={() => setActiveTab('simulation')}
        />
      )}

      {activeTab === 'insights' && (
        <InsightsView
          scenario={scenario}
          telemetry={telemetry}
          profile={profile}
          onReturnToSimulation={() => setActiveTab('simulation')}
        />
      )}

      {activeTab === 'history' && (
        <HistoryView
          history={history}
          activeScenarioId={scenario.id}
          onLoadScenario={(loaded) => launchScenario(loaded)}
          onDeleteHistoryItem={(runId) =>
            setHistory((prev) => prev.filter((item) => item.runId !== runId))
          }
          onReturnToSimulation={() => setActiveTab('simulation')}
        />
      )}
    </div>
  );
}
