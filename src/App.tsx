import { useEffect, useRef, useState } from 'react';
import { HistoryDrawer } from './components/HistoryDrawer';
import { LandingPage } from './components/LandingPage';
import { Navbar } from './components/Navbar';
import { ResultsDashboard } from './components/ResultsDashboard';
import { SimulationLoader } from './components/SimulationLoader';
import { SimulatorForm } from './components/SimulatorForm';
import { DEFAULT_BUTTERFLY_MODIFIERS } from './data/presets';
import {
  clearSimulationHistory,
  deleteSimulationFromHistory,
  loadSimulationHistory,
  saveSimulationToHistory,
} from './services/historyStorage';
import { runDecisionSimulation } from './services/simulationEngine';
import {
  ButterflyModifiers,
  DecisionInput,
  SavedSimulationRecord,
  SimulationResult,
} from './types/simulation';

const EMPTY_INPUT: DecisionInput = {
  title: '',
  category: 'Career',
  currentSituation: '',
  decision: '',
  expectedGoal: '',
  timeHorizon: '1 year',
  riskTolerance: 'Medium',
};

export default function App() {
  const [activeView, setActiveView] = useState<'landing' | 'simulator'>('landing');
  const [simulatorPhase, setSimulatorPhase] = useState<'input' | 'loading' | 'results'>('input');
  const [formInput, setFormInput] = useState<DecisionInput>(EMPTY_INPUT);
  const [baselineResult, setBaselineResult] = useState<SimulationResult | null>(null);
  const [currentResult, setCurrentResult] = useState<SimulationResult | null>(null);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [historyRecords, setHistoryRecords] = useState<SavedSimulationRecord[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setHistoryRecords(loadSimulationHistory());
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSimulator = () => {
    setActiveView('simulator');
    setSimulatorPhase('input');
    scrollToTop();
  };

  const handleGoHome = () => {
    setActiveView('landing');
    scrollToTop();
  };

  const handleNavigateLandingSection = (sectionId: string) => {
    if (activeView !== 'landing') {
      setActiveView('landing');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const executeSimulation = async (input: DecisionInput) => {
    setFormInput(input);
    setActiveView('simulator');
    setSimulatorPhase('loading');
    scrollToTop();

    const result = await runDecisionSimulation(input, DEFAULT_BUTTERFLY_MODIFIERS, {
      delayMs: 1200,
    });
    setBaselineResult(result);
    setCurrentResult(result);
    const updated = saveSimulationToHistory(result);
    setHistoryRecords(updated);
    setSimulatorPhase('results');
    scrollToTop();
  };

  const handleRegenerateButterfly = async (modifiers: ButterflyModifiers) => {
    if (!currentResult || !baselineResult) return;
    setIsRegenerating(true);
    const updatedResult = await runDecisionSimulation(currentResult.input, modifiers, {
      existingId: currentResult.id,
      previousResult: baselineResult,
      delayMs: 520,
    });
    setCurrentResult(updatedResult);
    const updatedHistory = saveSimulationToHistory(updatedResult);
    setHistoryRecords(updatedHistory);
    setIsRegenerating(false);
    showToast('Scenarios updated with Butterfly Effect adjustments.');
  };

  const handleSelectHistoryRecord = (record: SavedSimulationRecord) => {
    setFormInput(record.result.input);
    setBaselineResult(record.result);
    setCurrentResult(record.result);
    setActiveView('simulator');
    setSimulatorPhase('results');
    scrollToTop();
  };

  const handleDeleteHistoryRecord = (id: string) => {
    const updated = deleteSimulationFromHistory(id);
    setHistoryRecords(updated);
    showToast('Simulation removed from history.');
  };

  const handleClearHistory = () => {
    const updated = clearSimulationHistory();
    setHistoryRecords(updated);
    showToast('History cleared.');
  };

  return (
    <div className="min-h-screen bg-[#040711] text-slate-100 flex flex-col">
      <Navbar
        activeView={activeView}
        historyCount={historyRecords.length}
        onNavigateLandingSection={handleNavigateLandingSection}
        onOpenSimulator={handleOpenSimulator}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onGoHome={handleGoHome}
      />

      <main className="flex-1">
        {activeView === 'landing' ? (
          <LandingPage
            onStartSimulator={handleOpenSimulator}
            onExploreHowItWorks={() => handleNavigateLandingSection('how-it-works')}
            onRunExample={(input) => {
              void executeSimulation(input);
            }}
          />
        ) : simulatorPhase === 'loading' ? (
          <SimulationLoader input={formInput} />
        ) : simulatorPhase === 'results' && currentResult && baselineResult ? (
          <ResultsDashboard
            result={currentResult}
            baselineResult={baselineResult}
            isRegenerating={isRegenerating}
            historyCount={historyRecords.length}
            onEditInput={() => {
              setSimulatorPhase('input');
              scrollToTop();
            }}
            onNewSimulation={() => {
              setFormInput(EMPTY_INPUT);
              setBaselineResult(null);
              setCurrentResult(null);
              setSimulatorPhase('input');
              scrollToTop();
            }}
            onRegenerateButterfly={(mods) => {
              void handleRegenerateButterfly(mods);
            }}
            onOpenHistory={() => setIsHistoryOpen(true)}
          />
        ) : (
          <SimulatorForm
            initialValues={formInput}
            historyCount={historyRecords.length}
            onSubmit={(input) => {
              void executeSimulation(input);
            }}
            onReset={() => setFormInput(EMPTY_INPUT)}
            onOpenHistory={() => setIsHistoryOpen(true)}
          />
        )}
      </main>

      <HistoryDrawer
        isOpen={isHistoryOpen}
        records={historyRecords}
        onClose={() => setIsHistoryOpen(false)}
        onSelectRecord={handleSelectHistoryRecord}
        onDeleteRecord={handleDeleteHistoryRecord}
        onClearAll={handleClearHistory}
        onStartNew={handleOpenSimulator}
      />

      {/* Non-blocking subtle feedback toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-xl border border-cyan-500/30 bg-[#081024]/95 px-4 py-2.5 text-xs font-medium text-cyan-100 shadow-xl backdrop-blur-md animate-fade-slide-in"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
