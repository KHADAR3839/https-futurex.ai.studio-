import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  activeView: 'landing' | 'simulator';
  historyCount: number;
  onNavigateLandingSection: (sectionId: string) => void;
  onOpenSimulator: () => void;
  onOpenHistory: () => void;
  onGoHome: () => void;
}

export function Navbar({
  activeView,
  historyCount,
  onNavigateLandingSection,
  onOpenSimulator,
  onOpenHistory,
  onGoHome,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSectionClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateLandingSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-[#040711]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single text wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onGoHome();
          }}
          className="font-display text-lg font-bold tracking-[0.14em] text-slate-50 transition-colors hover:text-cyan-300 whitespace-nowrap shrink-0 cursor-pointer"
        >
          FUTUREX
        </button>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300" aria-label="Primary navigation">
          <button
            type="button"
            onClick={() => handleSectionClick('how-it-works')}
            className="transition-colors hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            How It Works
          </button>
          <button
            type="button"
            onClick={() => handleSectionClick('features')}
            className="transition-colors hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            Features
          </button>
          <button
            type="button"
            onClick={() => handleSectionClick('examples')}
            className="transition-colors hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            Examples
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenHistory();
            }}
            className="transition-colors hover:text-white whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
          >
            History{historyCount > 0 ? ` (${historyCount})` : ''}
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              if (activeView === 'simulator') {
                onGoHome();
              } else {
                onOpenSimulator();
              }
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-500 via-cyan-500 to-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(56,189,248,0.55)] transition-all duration-200 hover:brightness-110 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {activeView === 'simulator' ? 'Overview' : 'Simulate Future'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-slate-700/70 p-2 text-slate-200 hover:bg-slate-800/70 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-[#060b18]/98 px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            <button
              type="button"
              onClick={() => handleSectionClick('how-it-works')}
              className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-200 hover:bg-slate-800/60"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => handleSectionClick('features')}
              className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-200 hover:bg-slate-800/60"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => handleSectionClick('examples')}
              className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-200 hover:bg-slate-800/60"
            >
              Examples
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenHistory();
              }}
              className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-200 hover:bg-slate-800/60 tabular-nums"
            >
              History{historyCount > 0 ? ` (${historyCount})` : ''}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenSimulator();
              }}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-500 via-cyan-500 to-violet-500 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Simulate My Future
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
