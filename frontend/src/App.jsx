import { useEffect, useMemo, useState } from 'react';
import AnatomyView from './components/AnatomyView';
import BottomDeck from './components/BottomDeck';
import HeaderBar from './components/HeaderBar';
import HistoryView from './components/HistoryView';
import HumanHologram from './components/HumanHologram';
import InsightsView from './components/InsightsView';
import JarvisOrb from './components/JarvisOrb';
import OrganStack from './components/OrganStack';
import RightTelemetry from './components/RightTelemetry';
import SimulationControls from './components/SimulationControls';
import {
  BODY_SYSTEMS,
  DEFAULT_PROFILE,
  PRESET_SCENARIOS,
  buildScenarioFromPrompt,
  computeTelemetry,
} from './data/simulationEngine';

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
    {
      runId: 'seed-1',
      timestamp: 'Today • 17:08',
      scenario: PRESET_SCENARIOS[0],
    },
    {
      runId: 'seed-2',
      timestamp: 'Today • 16:40',
      scenario: PRESET_SCENARIOS[1],
    },
    {
      runId: 'seed-3',
      timestamp: 'Today • 15:15',
      scenario: PRESET_SCENARIOS[2],
    },
  ];
}

export default function App() {
  const [activeTab, setActiveTab] = useState('simulation');
  const [activeDrawer, setActiveDrawer] = useState(null);
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [activeSystems, setActiveSystems] = useState(
    BODY_SYSTEMS.map((s) => s.id)
  );
  const [simulationMode, setSimulationMode] = useState('Real-time');
  const [intensity, setIntensity] = useState(1.0);

  const [scenario, setScenario] = useState(PRESET_SCENARIOS[0]);
  // Default at 68% ("Peak Effect") to mirror the iconic dashboard state on launch
  const [progress, setProgress] = useState(68);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedOrgan, setSelectedOrgan] = useState(null);
  const [jarvisMessage, setJarvisMessage] = useState(
    "Hello! I'm BIO-JARVIS. What would you like to simulate today?"
  );
  const [isListening, setIsListening] = useState(false);
  const [history, setHistory] = useState(getInitialHistory);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(0, 20)));
    } catch {
      // ignore storage quota errors
    }
  }, [history]);

  // Playback loop for Activity Ribbon
  useEffect(() => {
    if (!isPlaying) return undefined;
    const stepMs = simulationMode === 'Accelerated' ? 60 : 140;
    const stepSize = simulationMode === 'Accelerated' ? 1.5 : 0.7;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 100;
        }
        return Math.min(100, Number((prev + stepSize).toFixed(1)));
      });
    }, stepMs);

    return () => clearInterval(timer);
  }, [isPlaying, simulationMode]);

  const effectiveIntensity =
    simulationMode === 'Stress Test' ? Math.min(1.8, intensity * 1.25) : intensity;

  const telemetry = useMemo(
    () => computeTelemetry(scenario, progress, effectiveIntensity, profile),
    [scenario, progress, effectiveIntensity, profile]
  );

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
      setJarvisMessage(scenario.organNotes[organId]);
    }
  };

  const launchScenario = (nextScenario) => {
    setScenario(nextScenario);
    setSelectedOrgan(null);
    setJarvisMessage(nextScenario.jarvisReply);
    setProgress(8);
    setIsPlaying(true);
    setActiveTab('simulation');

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
  };

  const handleSubmitPrompt = (text) => {
    const custom = buildScenarioFromPrompt(text);
    launchScenario(custom);
  };

  const handleToggleVoice = () => {
    const SpeechRec =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRec && !isListening) {
      try {
        const recognition = new SpeechRec();
        recognition.lang = 'en-US';
        recognition.interimResults = false;
        setIsListening(true);
        setJarvisMessage('Listening... describe a biological scenario.');
        recognition.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          setIsListening(false);
          handleSubmitPrompt(transcript);
        };
        recognition.onerror = () => {
          setIsListening(false);
          setJarvisMessage(
            'Voice input unavailable — type a scenario below or pick a preset.'
          );
        };
        recognition.onend = () => setIsListening(false);
        recognition.start();
        return;
      } catch {
        setIsListening(false);
      }
    }

    // Fallback simulated voice demo if SpeechRecognition is unsupported
    if (!isListening) {
      setIsListening(true);
      setJarvisMessage('Simulating voice capture: "100m sprint with VO2 surge"...');
      setTimeout(() => {
        setIsListening(false);
        launchScenario(PRESET_SCENARIOS[1]);
      }, 1400);
    } else {
      setIsListening(false);
    }
  };

  const handleReset = () => {
    setProfile(DEFAULT_PROFILE);
    setActiveSystems(BODY_SYSTEMS.map((s) => s.id));
    setSimulationMode('Real-time');
    setIntensity(1.0);
    setScenario(PRESET_SCENARIOS[0]);
    setProgress(68);
    setIsPlaying(false);
    setSelectedOrgan(null);
    setJarvisMessage(
      "Hello! I'm BIO-JARVIS. What would you like to simulate today?"
    );
  };

  const handleProgressChange = (nextProgress) => {
    setIsPlaying(false);
    setProgress(nextProgress);
  };

  const handleDeleteHistoryItem = (runId) => {
    setHistory((prev) => prev.filter((item) => item.runId !== runId));
  };

  return (
    <div className="hud-backdrop min-h-screen flex flex-col justify-between">
      <div className="hud-grid-overlay" aria-hidden="true" />

      {/* Top Navigation HUD */}
      <HeaderBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        profile={profile}
        simulationMode={simulationMode}
        onOpenProfile={() => {
          setActiveTab('simulation');
          setActiveDrawer('profile');
        }}
      />

      {/* Main Content Area */}
      {activeTab === 'simulation' && (
        <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 pb-4 pt-1 flex flex-col justify-between gap-3 relative z-10">
          {/* 3-Zone Main HUD Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center flex-1">
            {/* Left Column: Simulation Controls + AI Orb */}
            <div className="lg:col-span-3 flex flex-col justify-between gap-4 h-full">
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
                onReset={handleReset}
              />

              <JarvisOrb
                message={jarvisMessage}
                isPlaying={isPlaying}
                isListening={isListening}
              />
            </div>

            {/* Center Stage: Organ Stack + Holographic Human Body */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
              <div className="sm:col-span-5 order-2 sm:order-1">
                <OrganStack
                  telemetry={telemetry}
                  scenario={scenario}
                  selectedOrgan={selectedOrgan}
                  onSelectOrgan={handleSelectOrgan}
                />
              </div>

              <div className="sm:col-span-7 order-1 sm:order-2">
                <HumanHologram
                  telemetry={telemetry}
                  scenario={scenario}
                  activeSystems={activeSystems}
                  selectedOrgan={selectedOrgan}
                  onSelectOrgan={handleSelectOrgan}
                  isPlaying={isPlaying}
                />
              </div>
            </div>

            {/* Right Column: Live Telemetry Stack */}
            <div className="lg:col-span-4">
              <RightTelemetry telemetry={telemetry} isPlaying={isPlaying} />
            </div>
          </div>

          {/* Bottom Deck: Activity Ribbon + Prompt Bar + Insight */}
          <BottomDeck
            progress={progress}
            onProgressChange={handleProgressChange}
            isPlaying={isPlaying}
            onTogglePlay={() => {
              if (progress >= 100) setProgress(0);
              setIsPlaying((p) => !p);
            }}
            activePhaseId={telemetry.activePhaseId}
            scenario={scenario}
            onSubmitPrompt={handleSubmitPrompt}
            onSelectPreset={launchScenario}
            isListening={isListening}
            onToggleVoice={handleToggleVoice}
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
          onDeleteHistoryItem={handleDeleteHistoryItem}
          onReturnToSimulation={() => setActiveTab('simulation')}
        />
      )}
    </div>
  );
}
