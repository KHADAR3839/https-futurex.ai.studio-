import { useEffect, useState } from 'react';
import { DecisionInput } from '../types/simulation';

interface SimulationLoaderProps {
  input: DecisionInput;
}

const PHASES = [
  'Structuring context, constraints, and horizon…',
  'Generating best-case, most-likely, and worst-case branches…',
  'Evaluating risk exposure and hidden second-order effects…',
  'Synthesizing alternative approaches and milestone watchpoints…',
];

export function SimulationLoader({ input }: SimulationLoaderProps) {
  const [phaseIdx, setPhaseIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPhaseIdx((prev) => (prev + 1 < PHASES.length ? prev + 1 : prev));
    }, 310);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="mx-auto flex min-h-[68vh] max-w-2xl flex-col items-center justify-center px-5 py-16 text-center">
      <div className="glass-panel w-full rounded-2xl p-8 sm:p-10">
        {/* Animated Branching Progress Visual */}
        <div className="mx-auto max-w-xs">
          <svg viewBox="0 0 260 90" className="h-auto w-full" aria-hidden="true">
            <path
              d="M 20 45 C 80 45, 110 18, 240 16"
              fill="none"
              stroke="rgba(34, 211, 238, 0.25)"
              strokeWidth="2"
            />
            <path
              d="M 20 45 C 80 45, 110 18, 240 16"
              fill="none"
              stroke="#22d3ee"
              strokeWidth="2.5"
              className="animate-signal-flow"
            />
            <path
              d="M 20 45 L 240 45"
              fill="none"
              stroke="rgba(96, 165, 250, 0.25)"
              strokeWidth="2"
            />
            <path
              d="M 20 45 L 240 45"
              fill="none"
              stroke="#60a5fa"
              strokeWidth="2.5"
              className="animate-signal-flow-slow"
            />
            <path
              d="M 20 45 C 80 45, 110 72, 240 74"
              fill="none"
              stroke="rgba(167, 139, 250, 0.25)"
              strokeWidth="2"
            />
            <path
              d="M 20 45 C 80 45, 110 72, 240 74"
              fill="none"
              stroke="#a78bfa"
              strokeWidth="2.5"
              className="animate-signal-flow"
            />
            <circle cx="20" cy="45" r="5" fill="#38bdf8" />
            <circle cx="240" cy="16" r="4" fill="#22d3ee" />
            <circle cx="240" cy="45" r="4" fill="#60a5fa" />
            <circle cx="240" cy="74" r="4" fill="#a78bfa" />
          </svg>
        </div>

        <p className="mt-4 text-xs font-medium text-cyan-300">Running scenario model</p>
        <h2 className="font-display mt-2 text-2xl font-semibold text-white">
          Mapping possible futures
        </h2>
        <p className="mt-2 truncate text-sm text-slate-400">“{input.title}”</p>

        <p className="mt-6 min-h-[1.5rem] text-sm text-slate-200 transition-opacity duration-200">
          {PHASES[phaseIdx]}
        </p>

        <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500 transition-all duration-300"
            style={{ width: `${((phaseIdx + 1) / PHASES.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
