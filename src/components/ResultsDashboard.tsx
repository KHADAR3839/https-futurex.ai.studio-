import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Copy,
  History,
  Info,
  Plus,
  TrendingUp,
} from 'lucide-react';
import { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ButterflyModifiers, ScenarioBranch, SimulationResult } from '../types/simulation';
import { ButterflyEffectPanel } from './ButterflyEffectPanel';

interface ResultsDashboardProps {
  result: SimulationResult;
  baselineResult: SimulationResult;
  isRegenerating: boolean;
  historyCount: number;
  onEditInput: () => void;
  onNewSimulation: () => void;
  onRegenerateButterfly: (modifiers: ButterflyModifiers) => void;
  onOpenHistory: () => void;
}

type ScenarioFocus = 'all' | 'best' | 'most-likely' | 'worst';

function ScenarioCard({
  branch,
  labels,
  accent,
}: {
  branch: ScenarioBranch;
  labels: { primary: string; secondary: string };
  accent: {
    text: string;
    border: string;
    barBg: string;
  };
}) {
  return (
    <div className={`glass-panel flex h-full flex-col rounded-2xl p-6 ${accent.border}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className={`text-xs font-medium ${accent.text}`}>{branch.title}</p>
          <p className="font-display mt-1 text-xl font-semibold text-white">
            {branch.headlineMetricValue}
          </p>
          <p className="mt-0.5 text-xs text-slate-400">{branch.headlineMetricLabel}</p>
        </div>
        <div className="text-right shrink-0">
          <p className="font-mono text-lg font-semibold text-white tabular-nums">
            {branch.probabilityWeight}%
          </p>
          <p className="text-[11px] text-slate-400">est. weight</p>
        </div>
      </div>

      {/* Relative probability bar */}
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
        <div
          className={`h-full rounded-full ${accent.barBg}`}
          style={{ width: `${Math.min(100, branch.probabilityWeight * 1.6)}%` }}
        />
      </div>

      <p className="mt-4 text-sm leading-relaxed text-slate-300">{branch.summary}</p>

      <div className="mt-5 space-y-4 border-t border-slate-800/70 pt-4 text-xs leading-relaxed">
        <div>
          <p className="font-semibold text-slate-200">Possible outcomes</p>
          <ul className="mt-2 space-y-1.5 text-slate-300">
            {branch.outcomes.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={`font-semibold ${accent.text}`}>{labels.primary}</p>
          <ul className="mt-2 space-y-1.5 text-slate-400">
            {branch.keyDrivers.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-semibold text-slate-200">{labels.secondary}</p>
          <ul className="mt-2 space-y-1.5 text-slate-400">
            {branch.secondaryPoints.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function ResultsDashboard({
  result,
  baselineResult,
  isRegenerating,
  historyCount,
  onEditInput,
  onNewSimulation,
  onRegenerateButterfly,
  onOpenHistory,
}: ResultsDashboardProps) {
  const [scenarioFocus, setScenarioFocus] = useState<ScenarioFocus>('all');
  const [copied, setCopied] = useState(false);

  const handleCopySummary = async () => {
    const lines = [
      `FUTUREX Decision Simulation: ${result.input.title}`,
      `Category: ${result.input.category} | Horizon: ${result.input.timeHorizon} | Risk Tolerance: ${result.input.riskTolerance}`,
      ``,
      `Risk Score: ${result.riskProfile.riskScore}/100 (${result.riskProfile.riskLevelLabel})`,
      `Opportunity Score: ${result.riskProfile.opportunityScore}/100 (${result.riskProfile.opportunityLevelLabel})`,
      `Uncertainty: ${result.riskProfile.uncertaintyScore}/100 (${result.riskProfile.uncertaintyLabel})`,
      ``,
      `Recommendation (${result.recommendation.stance}):`,
      result.recommendation.summary,
      ``,
      `Best-Case: ${result.scenarios.best.headlineMetricValue} (${result.scenarios.best.probabilityWeight}%)`,
      `Most-Likely: ${result.scenarios.mostLikely.headlineMetricValue} (${result.scenarios.mostLikely.probabilityWeight}%)`,
      `Worst-Case: ${result.scenarios.worst.headlineMetricValue} (${result.scenarios.worst.probabilityWeight}%)`,
      ``,
      `Note: ${result.disclaimer}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const scenarioList = [
    {
      key: 'best' as const,
      branch: result.scenarios.best,
      labels: { primary: 'Opportunities', secondary: 'Advantages' },
      accent: {
        text: 'text-cyan-300',
        border: 'border-cyan-500/20',
        barBg: 'bg-gradient-to-r from-blue-500 to-cyan-400',
      },
    },
    {
      key: 'most-likely' as const,
      branch: result.scenarios.mostLikely,
      labels: { primary: 'Important factors', secondary: 'Key assumptions' },
      accent: {
        text: 'text-blue-300',
        border: 'border-blue-500/20',
        barBg: 'bg-blue-400',
      },
    },
    {
      key: 'worst' as const,
      branch: result.scenarios.worst,
      labels: { primary: 'Key risks', secondary: 'Challenges' },
      accent: {
        text: 'text-violet-300',
        border: 'border-violet-500/20',
        barBg: 'bg-gradient-to-r from-violet-500 to-rose-400',
      },
    },
  ];

  const visibleScenarios =
    scenarioFocus === 'all'
      ? scenarioList
      : scenarioList.filter((item) => item.key === scenarioFocus);

  const deltaRisk = result.riskProfile.riskScore - baselineResult.riskProfile.riskScore;
  const deltaOpp =
    result.riskProfile.opportunityScore - baselineResult.riskProfile.opportunityScore;

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-5 py-8 sm:px-8 sm:py-12 animate-fade-slide-in">
      {/* Top Action Header */}
      <div className="flex flex-col gap-5 border-b border-slate-800/70 pb-7 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="text-cyan-300">{result.input.category}</span>
            <span aria-hidden="true">·</span>
            <span>{result.input.timeHorizon} horizon</span>
            <span aria-hidden="true">·</span>
            <span>{result.input.riskTolerance} risk tolerance</span>
          </div>
          <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {result.input.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            <span className="text-slate-300 font-medium">Goal:</span> {result.input.expectedGoal}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onEditInput}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Edit Inputs
          </button>
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-cyan-300" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy Summary'}
          </button>
          <button
            type="button"
            onClick={onOpenHistory}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
          >
            <History className="h-3.5 w-3.5" />
            History{historyCount > 0 ? ` (${historyCount})` : ''}
          </button>
          <button
            type="button"
            onClick={onNewSimulation}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-500 via-cyan-500 to-violet-500 px-4 py-2 text-xs font-semibold text-white transition-all hover:brightness-110 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            New Simulation
          </button>
        </div>
      </div>

      {/* Explicit AI Possibilities Disclaimer Banner */}
      <div className="flex items-start gap-3 rounded-xl border border-blue-500/25 bg-blue-950/25 px-4 py-3.5 text-xs leading-relaxed text-slate-300">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
        <p>
          <strong className="font-semibold text-slate-100">Simulated possibilities only:</strong>{' '}
          {result.disclaimer}
        </p>
      </div>

      {/* A, B, C — Three Future Scenario Cards */}
      <section>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              Simulated Future Scenarios
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Best-case, most-likely, and worst-case outcomes calibrated to your inputs.
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#050a17]/80 p-1 w-fit">
            {[
              { id: 'all', label: 'All three' },
              { id: 'best', label: 'Best' },
              { id: 'most-likely', label: 'Most likely' },
              { id: 'worst', label: 'Worst' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setScenarioFocus(tab.id as ScenarioFocus)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  scenarioFocus === tab.id
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`mt-5 grid grid-cols-1 gap-6 ${
            scenarioFocus === 'all' ? 'lg:grid-cols-3' : 'max-w-3xl'
          }`}
        >
          {visibleScenarios.map((item) => (
            <ScenarioCard
              key={item.key}
              branch={item.branch}
              labels={item.labels}
              accent={item.accent}
            />
          ))}
        </div>
      </section>

      {/* D — Risk Analysis & Factor Breakdown */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="glass-panel rounded-2xl p-6 lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-blue-300">Risk & Opportunity Analysis</p>
            <h2 className="font-display mt-1 text-xl font-semibold text-white">
              Decision Exposure Indicators
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Relative 0–100 model scores comparing potential downside against upside potential.
            </p>
          </div>

          <div className="mt-6 space-y-5">
            {/* Risk Score */}
            <div>
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-slate-200">Risk score</span>
                <div className="flex items-baseline gap-2">
                  {deltaRisk !== 0 && (
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        deltaRisk < 0 ? 'text-cyan-300' : 'text-rose-300'
                      }`}
                    >
                      ({deltaRisk > 0 ? '+' : ''}
                      {deltaRisk} vs base)
                    </span>
                  )}
                  <span className="font-mono text-xl font-semibold text-rose-300 tabular-nums">
                    {result.riskProfile.riskScore}
                  </span>
                  <span className="text-xs text-slate-400">/ 100 · {result.riskProfile.riskLevelLabel}</span>
                </div>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-rose-400 transition-all duration-300"
                  style={{ width: `${result.riskProfile.riskScore}%` }}
                />
              </div>
            </div>

            {/* Opportunity Score */}
            <div>
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-slate-200">Opportunity score</span>
                <div className="flex items-baseline gap-2">
                  {deltaOpp !== 0 && (
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        deltaOpp > 0 ? 'text-cyan-300' : 'text-amber-300'
                      }`}
                    >
                      ({deltaOpp > 0 ? '+' : ''}
                      {deltaOpp} vs base)
                    </span>
                  )}
                  <span className="font-mono text-xl font-semibold text-cyan-300 tabular-nums">
                    {result.riskProfile.opportunityScore}
                  </span>
                  <span className="text-xs text-slate-400">/ 100 · {result.riskProfile.opportunityLevelLabel}</span>
                </div>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-300"
                  style={{ width: `${result.riskProfile.opportunityScore}%` }}
                />
              </div>
            </div>

            {/* Uncertainty Indicator */}
            <div>
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-slate-200">Uncertainty indicator</span>
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-xl font-semibold text-violet-300 tabular-nums">
                    {result.riskProfile.uncertaintyScore}
                  </span>
                  <span className="text-xs text-slate-400">/ 100 · {result.riskProfile.uncertaintyLabel}</span>
                </div>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-400 to-violet-400 transition-all duration-300"
                  style={{ width: `${result.riskProfile.uncertaintyScore}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Factor Driver Bar Chart */}
        <div className="glass-panel rounded-2xl p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-white">
                Primary Risk & Opportunity Drivers
              </h3>
              <p className="mt-0.5 text-xs text-slate-400">
                Violet/rose indicates risk drag; blue/cyan indicates upside leverage.
              </p>
            </div>
          </div>
          <div className="mt-5 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={result.riskProfile.breakdown}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 10, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  axisLine={{ stroke: 'rgba(148,163,184,0.16)' }}
                />
                <YAxis
                  type="category"
                  dataKey="factor"
                  width={132}
                  tick={{ fill: '#e2e8f0', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(56,189,248,0.06)' }}
                  contentStyle={{
                    backgroundColor: '#081024',
                    border: '1px solid rgba(148,163,184,0.22)',
                    borderRadius: '10px',
                    fontSize: '12px',
                    color: '#f1f5f9',
                  }}
                  formatter={(value: unknown) => [`${String(value)} / 100`, 'Index']}
                />
                <Bar dataKey="score" radius={[0, 6, 6, 0]} barSize={20}>
                  {result.riskProfile.breakdown.map((entry) => (
                    <Cell
                      key={entry.factor}
                      fill={entry.category === 'risk' ? '#a78bfa' : '#22d3ee'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Unique Feature — Butterfly Effect */}
      <ButterflyEffectPanel
        currentResult={result}
        baselineResult={baselineResult}
        isRegenerating={isRegenerating}
        onRegenerate={onRegenerateButterfly}
      />

      {/* E — Future Timeline Chart & Chronological Milestones */}
      <section className="glass-panel rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-cyan-300">Future Timeline</p>
            <h2 className="font-display mt-1 text-2xl font-semibold text-white">
              Projected Trajectory Across {result.input.timeHorizon}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              Best case
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              Most likely
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-violet-400" />
              Worst case
            </span>
          </div>
        </div>

        <div className="mt-6 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={result.timeline} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="areaBest" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="areaLikely" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="areaWorst" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
              <XAxis
                dataKey="period"
                tick={{ fill: '#cbd5e1', fontSize: 12, fontFamily: 'JetBrains Mono' }}
                axisLine={{ stroke: 'rgba(148,163,184,0.2)' }}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#081024',
                  border: '1px solid rgba(148,163,184,0.22)',
                  borderRadius: '10px',
                  fontSize: '12px',
                  color: '#f1f5f9',
                }}
              />
              <Area
                type="monotone"
                dataKey="bestCase"
                name="Best case"
                stroke="#22d3ee"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#areaBest)"
              />
              <Area
                type="monotone"
                dataKey="mostLikely"
                name="Most likely"
                stroke="#60a5fa"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#areaLikely)"
              />
              <Area
                type="monotone"
                dataKey="worstCase"
                name="Worst case"
                stroke="#a78bfa"
                strokeWidth={2.2}
                fillOpacity={1}
                fill="url(#areaWorst)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Chronological Milestones */}
        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-slate-800/70 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {result.timeline.map((step, idx) => (
            <div key={step.period} className="flex flex-col">
              <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                <span className="text-cyan-300">{step.period}</span>
                <span className="text-slate-500">Gate 0{idx + 1}</span>
              </div>
              <h3 className="font-display mt-2 text-base font-semibold text-white">
                {step.milestoneTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {step.milestoneDetail}
              </p>
              <p className="mt-auto pt-3 text-[11px] leading-relaxed text-amber-300/90">
                Watchpoint: {step.watchpoint}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Hidden Consequences */}
      <section>
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-violet-300">Second-Order Effects</p>
          <h2 className="font-display mt-1 text-xl font-semibold text-white">
            Hidden Consequences Worth Considering
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {result.hiddenConsequences.map((item) => (
            <div key={item.title} className="glass-panel rounded-2xl p-5">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span
                  className={
                    item.impact === 'Positive'
                      ? 'text-cyan-300'
                      : item.impact === 'Caution'
                      ? 'text-rose-300'
                      : 'text-amber-300'
                  }
                >
                  {item.impact}
                </span>
                <span aria-hidden="true">·</span>
                <span>{item.horizon}</span>
              </div>
              <h3 className="font-display mt-2 text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* F — Alternative Decision Suggestions */}
      <section>
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-blue-300">Alternative Approaches</p>
          <h2 className="font-display mt-1 text-2xl font-semibold text-white">
            Three Alternative Decisions to Compare
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {result.alternatives.map((alt) => (
            <div key={alt.id} className="glass-panel flex h-full flex-col rounded-2xl p-6">
              <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
                <span className="text-cyan-300">{alt.strategyType}</span>
                <span className="font-mono tabular-nums text-slate-300">
                  Risk {alt.estimatedRiskShift >= 0 ? '+' : ''}
                  {alt.estimatedRiskShift} · Upside {alt.estimatedUpsideShift >= 0 ? '+' : ''}
                  {alt.estimatedUpsideShift}
                </span>
              </div>
              <h3 className="font-display mt-2 text-lg font-semibold text-white">{alt.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{alt.description}</p>

              <div className="mt-5 space-y-3 border-t border-slate-800/70 pt-4 text-xs">
                <div>
                  <p className="font-semibold text-cyan-300 inline-flex items-center gap-1.5">
                    <TrendingUp className="h-3.5 w-3.5" />
                    Potential advantages
                  </p>
                  <ul className="mt-1.5 space-y-1 text-slate-300">
                    {alt.advantages.map((adv) => (
                      <li key={adv}>• {adv}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-amber-300 inline-flex items-center gap-1.5">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Potential disadvantages
                  </p>
                  <ul className="mt-1.5 space-y-1 text-slate-400">
                    {alt.disadvantages.map((dis) => (
                      <li key={dis}>• {dis}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* G — AI Recommendation */}
      <section className="glass-panel rounded-2xl border-cyan-500/25 p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-cyan-300">Balanced Recommendation</p>
            <h2 className="font-display mt-1.5 text-2xl font-bold text-white sm:text-3xl">
              {result.recommendation.stance}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
              {result.recommendation.summary}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#050a17]/75 p-4 lg:max-w-xs shrink-0">
            <p className="text-xs font-medium text-cyan-300">Suggested immediate next step</p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
              {result.recommendation.immediateNextStep}
            </p>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 border-t border-slate-800/70 pt-6 md:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold text-white">Reasoning behind this view</h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300">
              {result.recommendation.reasoning.map((reason) => (
                <li key={reason} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">Important uncertainties to monitor</h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-400">
              {result.recommendation.keyUncertainties.map((unc) => (
                <li key={unc} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-violet-400" />
                  <span>{unc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
