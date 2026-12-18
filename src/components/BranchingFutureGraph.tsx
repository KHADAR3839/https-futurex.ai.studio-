import { useState } from 'react';

type BranchKey = 'best' | 'likely' | 'worst';

interface BranchInfo {
  key: BranchKey;
  label: string;
  weight: string;
  color: string;
  summary: string;
  horizonOutcome: string;
}

const BRANCHES: Record<BranchKey, BranchInfo> = {
  best: {
    key: 'best',
    label: 'Best-case branch',
    weight: '28% weight',
    color: '#22d3ee',
    summary: 'Early traction, mentor leverage, and calm market conditions compound upside quickly.',
    horizonOutcome: 'Strong momentum · High optionality',
  },
  likely: {
    key: 'likely',
    label: 'Most-likely branch',
    weight: '48% weight',
    color: '#60a5fa',
    summary: 'Initial friction gives way to disciplined adaptation and sustainable progress.',
    horizonOutcome: 'Balanced progress · Durable skill lift',
  },
  worst: {
    key: 'worst',
    label: 'Worst-case branch',
    weight: '24% weight',
    color: '#a78bfa',
    summary: 'Longer ramp times and unexpected external shocks test runway and resilience.',
    horizonOutcome: 'Downside pressure · Pivot required',
  },
};

export function BranchingFutureGraph() {
  const [hovered, setHovered] = useState<BranchKey>('best');
  const active = BRANCHES[hovered];

  return (
    <div className="glass-panel relative overflow-hidden rounded-2xl p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4 border-b border-slate-800/70 pb-4">
        <div>
          <p className="text-xs font-medium text-slate-400">Interactive Branch Map</p>
          <p className="font-display mt-0.5 text-base font-semibold text-slate-100">
            Divergent Outcome Trajectories
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-slate-900/80 p-1">
          {(['best', 'likely', 'worst'] as BranchKey[]).map((key) => {
            const isActive = hovered === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setHovered(key)}
                onMouseEnter={() => setHovered(key)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {key === 'best' ? 'Best' : key === 'likely' ? 'Likely' : 'Worst'}
              </button>
            );
          })}
        </div>
      </div>

      {/* SVG Branching Future Visualization */}
      <div className="relative mt-4">
        <svg
          viewBox="0 0 600 280"
          className="h-auto w-full"
          role="img"
          aria-label="Abstract branching visualization showing best-case, most-likely, and worst-case future decision paths"
        >
          <defs>
            <linearGradient id="fxBestGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="fxLikelyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="fxWorstGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.95" />
            </linearGradient>
            <filter id="fxSoftGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Vertical horizon guide lines */}
          {[195, 345, 495].map((x, idx) => (
            <g key={x}>
              <line
                x1={x}
                y1="24"
                x2={x}
                y2="242"
                stroke="rgba(148, 163, 184, 0.12)"
                strokeDasharray="4 6"
              />
              <text
                x={x}
                y="264"
                textAnchor="middle"
                fill="rgba(148, 163, 184, 0.72)"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
              >
                {idx === 0 ? '6 Months' : idx === 1 ? '1 Year' : '3 Years'}
              </text>
            </g>
          ))}

          {/* Origin label */}
          <text
            x="48"
            y="264"
            textAnchor="middle"
            fill="rgba(148, 163, 184, 0.72)"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            Today
          </text>

          {/* Secondary subtle butterfly sub-branches */}
          <path
            d="M 195 108 C 280 86, 360 58, 495 40"
            fill="none"
            stroke="rgba(34, 211, 238, 0.16)"
            strokeWidth="1.2"
          />
          <path
            d="M 195 140 C 290 120, 380 105, 495 92"
            fill="none"
            stroke="rgba(96, 165, 250, 0.16)"
            strokeWidth="1.2"
          />
          <path
            d="M 195 170 C 285 190, 375 205, 495 232"
            fill="none"
            stroke="rgba(167, 139, 250, 0.18)"
            strokeWidth="1.2"
          />

          {/* Main Best-case path */}
          <path
            d="M 48 140 C 125 140, 145 108, 195 108 C 285 108, 365 62, 495 54"
            fill="none"
            stroke="url(#fxBestGrad)"
            strokeWidth={hovered === 'best' ? 3 : 1.75}
            opacity={hovered === 'best' ? 1 : 0.42}
            filter={hovered === 'best' ? 'url(#fxSoftGlow)' : undefined}
            className="transition-opacity duration-200"
          />
          <path
            d="M 48 140 C 125 140, 145 108, 195 108 C 285 108, 365 62, 495 54"
            fill="none"
            stroke="#67e8f9"
            strokeWidth="2"
            className="animate-signal-flow"
            opacity={hovered === 'best' ? 0.95 : 0.28}
          />

          {/* Main Most-likely path */}
          <path
            d="M 48 140 C 125 140, 145 140, 195 140 C 295 140, 375 124, 495 118"
            fill="none"
            stroke="url(#fxLikelyGrad)"
            strokeWidth={hovered === 'likely' ? 3 : 1.75}
            opacity={hovered === 'likely' ? 1 : 0.42}
            filter={hovered === 'likely' ? 'url(#fxSoftGlow)' : undefined}
            className="transition-opacity duration-200"
          />
          <path
            d="M 48 140 C 125 140, 145 140, 195 140 C 295 140, 375 124, 495 118"
            fill="none"
            stroke="#93c5fd"
            strokeWidth="2"
            className="animate-signal-flow-slow"
            opacity={hovered === 'likely' ? 0.9 : 0.25}
          />

          {/* Main Worst-case path */}
          <path
            d="M 48 140 C 125 140, 145 170, 195 170 C 285 170, 365 205, 495 212"
            fill="none"
            stroke="url(#fxWorstGrad)"
            strokeWidth={hovered === 'worst' ? 3 : 1.75}
            opacity={hovered === 'worst' ? 1 : 0.42}
            filter={hovered === 'worst' ? 'url(#fxSoftGlow)' : undefined}
            className="transition-opacity duration-200"
          />
          <path
            d="M 48 140 C 125 140, 145 170, 195 170 C 285 170, 365 205, 495 212"
            fill="none"
            stroke="#c4b5fd"
            strokeWidth="2"
            className="animate-signal-flow"
            opacity={hovered === 'worst' ? 0.9 : 0.25}
          />

          {/* Interactive hit targets / nodes */}
          <circle cx="48" cy="140" r="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          <circle cx="48" cy="140" r="3" fill="#e0f2fe" />

          {/* Branch split markers */}
          <circle cx="195" cy="108" r="4.5" fill="#22d3ee" opacity={hovered === 'best' ? 1 : 0.45} />
          <circle cx="195" cy="140" r="4.5" fill="#60a5fa" opacity={hovered === 'likely' ? 1 : 0.45} />
          <circle cx="195" cy="170" r="4.5" fill="#a78bfa" opacity={hovered === 'worst' ? 1 : 0.45} />

          {/* Terminal nodes */}
          <g onMouseEnter={() => setHovered('best')} onClick={() => setHovered('best')} className="cursor-pointer">
            <circle cx="495" cy="54" r="7.5" fill="#082f49" stroke="#22d3ee" strokeWidth="2.5" />
            <text x="512" y="58" fill={hovered === 'best' ? '#67e8f9' : '#94a3b8'} fontSize="12" fontWeight="600">
              Best Case
            </text>
          </g>
          <g onMouseEnter={() => setHovered('likely')} onClick={() => setHovered('likely')} className="cursor-pointer">
            <circle cx="495" cy="118" r="7.5" fill="#0f172a" stroke="#60a5fa" strokeWidth="2.5" />
            <text x="512" y="122" fill={hovered === 'likely' ? '#93c5fd' : '#94a3b8'} fontSize="12" fontWeight="600">
              Most Likely
            </text>
          </g>
          <g onMouseEnter={() => setHovered('worst')} onClick={() => setHovered('worst')} className="cursor-pointer">
            <circle cx="495" cy="212" r="7.5" fill="#1e1b4b" stroke="#a78bfa" strokeWidth="2.5" />
            <text x="512" y="216" fill={hovered === 'worst' ? '#c4b5fd' : '#94a3b8'} fontSize="12" fontWeight="600">
              Worst Case
            </text>
          </g>
        </svg>
      </div>

      {/* Selected Branch Readout */}
      <div className="mt-4 flex flex-col gap-1.5 border-t border-slate-800/70 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="font-semibold" style={{ color: active.color }}>
              {active.label}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{active.weight}</span>
          </div>
          <p className="mt-1 text-sm text-slate-200">{active.summary}</p>
        </div>
        <div className="shrink-0 text-xs font-medium text-slate-400 sm:text-right">
          {active.horizonOutcome}
        </div>
      </div>
    </div>
  );
}
