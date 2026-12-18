import {
  ArrowRight,
  GitBranch,
  Layers,
  ShieldAlert,
  SlidersHorizontal,
  TrendingUp,
} from 'lucide-react';
import { EXAMPLE_PRESETS } from '../data/presets';
import { DecisionInput } from '../types/simulation';
import { BranchingFutureGraph } from './BranchingFutureGraph';

interface LandingPageProps {
  onStartSimulator: () => void;
  onExploreHowItWorks: () => void;
  onRunExample: (input: DecisionInput) => void;
}

const SCENARIO_PREVIEWS = [
  {
    key: 'best',
    label: 'Best-Case Future',
    meta: 'High alignment · Upside path',
    accentClass: 'text-cyan-300',
    borderHover: 'hover:border-cyan-400/40',
    summary:
      'Early validation, strong support networks, and favorable timing multiply your upside and widen future options.',
    points: [
      'Faster momentum toward core financial or career goals',
      'Compounding leverage from relationships and skills',
      'Greater freedom to shape subsequent moves',
    ],
  },
  {
    key: 'likely',
    label: 'Most-Likely Future',
    meta: 'Balanced reality · Core baseline',
    accentClass: 'text-blue-300',
    borderHover: 'hover:border-blue-400/40',
    summary:
      'Progress moves unevenly through expected friction before stabilizing into durable, realistic gains.',
    points: [
      'Early learning curve followed by steady execution',
      'Clear visibility into critical assumptions to protect',
      'Practical progress tied closely to preparation buffer',
    ],
  },
  {
    key: 'worst',
    label: 'Worst-Case Future',
    meta: 'Stress test · Downside path',
    accentClass: 'text-violet-300',
    borderHover: 'hover:border-violet-400/40',
    summary:
      'External headwinds or thin reserves slow momentum—exposing exact risks to guard against before you commit.',
    points: [
      'Cash-flow or timing pressure from delayed traction',
      'Early warning signals worth defining upfront',
      'Reversible fallback paths to limit permanent damage',
    ],
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    number: '01.',
    title: 'Frame your real-life decision',
    description:
      'Enter the choice you face, your current situation, desired outcome, time horizon, and personal comfort with risk.',
  },
  {
    number: '02.',
    title: 'Generate divergent branches',
    description:
      'The decision engine models best-case, most-likely, and worst-case trajectories alongside hidden second-order consequences.',
  },
  {
    number: '03.',
    title: 'Stress-test with Butterfly Effect',
    description:
      'Shift a single assumption—extra runway, mentor guidance, delayed timing, or market volatility—and watch outcome curves respond.',
  },
  {
    number: '04.',
    title: 'Act with clearer safeguards',
    description:
      'Compare three concrete alternative approaches and leave with a balanced recommendation, milestones, and watchpoints.',
  },
];

export function LandingPage({
  onStartSimulator,
  onExploreHowItWorks,
  onRunExample,
}: LandingPageProps) {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800/60">
        {/* Atmospheric backdrop image */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src="/src/assets/images/futurex_horizon_bg_1797611612124.jpg"
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040711] via-[#040711]/88 to-[#040711]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040711] via-transparent to-[#040711]/40" />
          <div className="grid-backdrop absolute inset-0" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-wide text-cyan-300/90">
                AI Decision Intelligence Platform
              </p>
              <h1
                className="font-display mt-4 max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
                style={{ textWrap: 'balance' }}
              >
                Your Decisions Shape Tomorrow.{' '}
                <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                  See What Comes Next.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Explore possible futures before making life’s biggest decisions. Powered by AI
                decision intelligence.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={onStartSimulator}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 via-cyan-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_36px_-10px_rgba(34,211,238,0.5)] transition-all duration-200 hover:brightness-110 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Simulate My Future
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onExploreHowItWorks}
                  className="inline-flex items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/50 px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur-md transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore How It Works
                </button>
              </div>

              <p className="mt-6 text-xs leading-relaxed text-slate-400 max-w-lg">
                Prototype note: Scenarios shown are simulated possibilities generated by a
                structured local decision model to support reflection—not guaranteed predictions.
              </p>
            </div>

            {/* Right Interactive Branching Visualization */}
            <div className="lg:col-span-6">
              <BranchingFutureGraph />
            </div>
          </div>
        </div>
      </section>

      {/* Three Scenario Preview Cards */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-blue-300">Multi-Path Foresight</p>
          <h2
            className="font-display mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            Every major decision branches into three distinct realities
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Instead of guessing one outcome, compare upside momentum, realistic friction, and
            downside risk side by side before acting.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SCENARIO_PREVIEWS.map((card) => (
            <button
              key={card.key}
              type="button"
              onClick={onStartSimulator}
              className={`glass-panel glass-panel-hover group flex h-full flex-col rounded-2xl p-6 text-left cursor-pointer ${card.borderHover}`}
            >
              <p className={`text-xs font-medium ${card.accentClass}`}>{card.meta}</p>
              <h3 className="font-display mt-2 text-xl font-semibold text-white">
                {card.label}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{card.summary}</p>
              <ul className="mt-5 space-y-2 border-t border-slate-800/70 pt-4 text-xs leading-relaxed text-slate-400">
                {card.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-500" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-5 text-xs font-medium text-slate-300 transition-colors group-hover:text-cyan-300 inline-flex items-center gap-1.5">
                Model your own path
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-t border-slate-800/60 bg-[#060b18]/60">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-cyan-300">How It Works</p>
            <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              From raw uncertainty to a structured decision plan
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div key={step.number} className="border-t border-slate-700/70 pt-5">
                <span className="font-mono text-sm font-medium text-cyan-400 tabular-nums">
                  {step.number}
                </span>
                <h3 className="font-display mt-3 text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features — Asymmetric Bento Grid */}
      <section id="features" className="border-t border-slate-800/60">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-violet-300">Platform Capabilities</p>
            <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Built for high-stakes life and strategy choices
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Marquee Feature */}
            <div className="glass-panel rounded-2xl p-7 lg:col-span-2">
              <div className="flex items-center gap-3 text-cyan-300">
                <SlidersHorizontal className="h-5 w-5" />
                <span className="text-xs font-medium">Signature Mode</span>
              </div>
              <h3 className="font-display mt-3 text-2xl font-semibold text-white">
                Interactive Butterfly Effect Lab
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
                Small shifts compound. Delay a launch by six months, add an experienced mentor,
                expand your financial cushion, or stress-test a market downturn—then regenerate the
                full scenario tree to see exactly how risk and opportunity deltas move.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-800/70 pt-5 sm:grid-cols-3">
                <div>
                  <p className="text-xs text-slate-400">Timing sensitivity</p>
                  <p className="font-display mt-1 text-base font-semibold text-white">
                    Earlier vs. Staged
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Safety margin</p>
                  <p className="font-display mt-1 text-base font-semibold text-white">
                    Runway & Buffer
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">External climate</p>
                  <p className="font-display mt-1 text-base font-semibold text-white">
                    Volatility Stress-Test
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-7">
              <div className="flex items-center gap-3 text-blue-300">
                <ShieldAlert className="h-5 w-5" />
                <span className="text-xs font-medium">Risk Analysis</span>
              </div>
              <h3 className="font-display mt-3 text-xl font-semibold text-white">
                Quantified Trade-off View
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Inspect structured Risk, Opportunity, and Uncertainty indicators broken down by
                practical drivers—not vague pros and cons lists.
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-7">
              <div className="flex items-center gap-3 text-violet-300">
                <TrendingUp className="h-5 w-5" />
                <span className="text-xs font-medium">Timeline Modeling</span>
              </div>
              <h3 className="font-display mt-3 text-xl font-semibold text-white">
                Horizon Trajectory Curves
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Visualize how outcomes diverge over 6 months, 1 year, 3 years, or 5 years with
                milestone watchpoints along the way.
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-7">
              <div className="flex items-center gap-3 text-cyan-300">
                <Layers className="h-5 w-5" />
                <span className="text-xs font-medium">Second-Order Effects</span>
              </div>
              <h3 className="font-display mt-3 text-xl font-semibold text-white">
                Hidden Consequences
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Uncover less obvious ripples on energy, identity, liquidity, peer networks, and
                future career optionality.
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-7">
              <div className="flex items-center gap-3 text-blue-300">
                <GitBranch className="h-5 w-5" />
                <span className="text-xs font-medium">Alternative Paths</span>
              </div>
              <h3 className="font-display mt-3 text-xl font-semibold text-white">
                Three Strategic Alternatives
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Every simulation proposes realistic lower-risk bridges, staged launches, or hybrid
                options with clear advantages and trade-offs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Example Decision Simulations */}
      <section id="examples" className="border-t border-slate-800/60 bg-[#060b18]/60">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-cyan-300">Example Simulations</p>
              <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Try a realistic decision scenario in one click
              </h2>
            </div>
            <button
              type="button"
              onClick={onStartSimulator}
              className="text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Create custom simulation
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {EXAMPLE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => onRunExample(preset.input)}
                className="glass-panel glass-panel-hover group flex h-full flex-col rounded-2xl p-6 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="text-cyan-300">{preset.input.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{preset.input.timeHorizon}</span>
                  <span aria-hidden="true">·</span>
                  <span>{preset.input.riskTolerance} risk tolerance</span>
                </div>
                <h3 className="font-display mt-2.5 text-lg font-semibold text-white">
                  {preset.shortLabel}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">
                  {preset.input.decision}
                </p>
                <div className="mt-auto flex items-center justify-between border-t border-slate-800/70 pt-4 text-xs">
                  <span className="text-slate-400">{preset.highlightOutcome}</span>
                  <span className="font-medium text-cyan-300 inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                    Run demo
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="border-t border-slate-800/60">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="glass-panel rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16">
            <h2
              className="font-display mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Test your next turning point before you commit
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Run unlimited local simulations, compare alternate futures, and save your decision
              history directly in your browser.
            </p>
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={onStartSimulator}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 via-cyan-500 to-violet-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_36px_-10px_rgba(34,211,238,0.5)] transition-all duration-200 hover:brightness-110 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Simulate My Future
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-800/70 bg-[#03060e]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="font-display text-sm font-bold tracking-[0.14em] text-slate-100">
              FUTUREX
            </p>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-400">
              Interactive decision intelligence prototype for exploring possible future scenarios.
              Simulated outputs are structured possibilities, not guaranteed predictions or
              professional advice.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
            <button
              type="button"
              onClick={onExploreHowItWorks}
              className="hover:text-slate-100 transition-colors cursor-pointer"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={onStartSimulator}
              className="hover:text-slate-100 transition-colors cursor-pointer"
            >
              Simulator
            </button>
            <span>© {new Date().getFullYear()} FUTUREX</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
