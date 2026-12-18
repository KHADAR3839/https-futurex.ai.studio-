import { RefreshCw, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BUTTERFLY_PRESETS, DEFAULT_BUTTERFLY_MODIFIERS } from '../data/presets';
import { ButterflyModifiers, SimulationResult } from '../types/simulation';

interface ButterflyEffectPanelProps {
  currentResult: SimulationResult;
  baselineResult: SimulationResult;
  isRegenerating: boolean;
  onRegenerate: (modifiers: ButterflyModifiers) => void;
}

const TIMING_LABELS: Record<number, string> = {
  [-2]: 'Much earlier',
  [-1]: 'Slightly earlier',
  [0]: 'As planned',
  [1]: 'Staged delay',
  [2]: 'Pilot first',
};

export function ButterflyEffectPanel({
  currentResult,
  baselineResult,
  isRegenerating,
  onRegenerate,
}: ButterflyEffectPanelProps) {
  const [draft, setDraft] = useState<ButterflyModifiers>(currentResult.modifiers);

  useEffect(() => {
    setDraft(currentResult.modifiers);
  }, [currentResult.id, currentResult.modifiers]);

  const riskDelta = currentResult.riskProfile.riskScore - baselineResult.riskProfile.riskScore;
  const oppDelta =
    currentResult.riskProfile.opportunityScore - baselineResult.riskProfile.opportunityScore;
  const uncDelta =
    currentResult.riskProfile.uncertaintyScore - baselineResult.riskProfile.uncertaintyScore;

  const hasPendingChange =
    draft.timingShift !== currentResult.modifiers.timingShift ||
    draft.preparationBuffer !== currentResult.modifiers.preparationBuffer ||
    draft.supportNetwork !== currentResult.modifiers.supportNetwork ||
    draft.marketVolatility !== currentResult.modifiers.marketVolatility ||
    draft.customTweak.trim() !== currentResult.modifiers.customTweak.trim();

  const applyPreset = (presetId: string) => {
    const preset = BUTTERFLY_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setDraft((prev) => ({
      ...prev,
      ...preset.apply,
      presetId: preset.id,
    }));
  };

  const handleResetBaseline = () => {
    const resetState = { ...DEFAULT_BUTTERFLY_MODIFIERS };
    setDraft(resetState);
    onRegenerate(resetState);
  };

  const formatDelta = (value: number) => {
    if (value === 0) return '0';
    return `${value > 0 ? '+' : ''}${value}`;
  };

  return (
    <section id="butterfly-effect" className="glass-panel rounded-2xl p-6 sm:p-8">
      <div className="flex flex-col gap-4 border-b border-slate-800/70 pb-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-cyan-300">
            <SlidersHorizontal className="h-4 w-4" />
            <span className="text-xs font-medium">Interactive Sensitivity Lab</span>
          </div>
          <h2 className="font-display mt-2 text-2xl font-semibold text-white">
            Butterfly Effect
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Modify one small assumption below and regenerate your scenarios to observe how early
            choices ripple across risk exposure, upside, and timeline trajectories.
          </p>
        </div>

        {/* Baseline Comparison Readout */}
        <div className="grid grid-cols-3 gap-4 rounded-xl border border-slate-800 bg-[#050a17]/75 px-4 py-3 shrink-0">
          <div>
            <p className="text-[11px] text-slate-400">Risk shift</p>
            <p
              className={`font-mono mt-0.5 text-sm font-semibold tabular-nums ${
                riskDelta < 0
                  ? 'text-cyan-300'
                  : riskDelta > 0
                  ? 'text-rose-300'
                  : 'text-slate-300'
              }`}
            >
              {formatDelta(riskDelta)} pts
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-400">Upside shift</p>
            <p
              className={`font-mono mt-0.5 text-sm font-semibold tabular-nums ${
                oppDelta > 0
                  ? 'text-cyan-300'
                  : oppDelta < 0
                  ? 'text-amber-300'
                  : 'text-slate-300'
              }`}
            >
              {formatDelta(oppDelta)} pts
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-400">Uncertainty</p>
            <p
              className={`font-mono mt-0.5 text-sm font-semibold tabular-nums ${
                uncDelta < 0
                  ? 'text-cyan-300'
                  : uncDelta > 0
                  ? 'text-violet-300'
                  : 'text-slate-300'
              }`}
            >
              {formatDelta(uncDelta)} pts
            </p>
          </div>
        </div>
      </div>

      {/* One-Click Assumption Presets */}
      <div className="mt-6">
        <p className="text-xs font-medium text-slate-400">Quick assumption tweaks</p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {BUTTERFLY_PRESETS.map((preset) => {
            const active = draft.presetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                  active
                    ? 'border-cyan-400/70 bg-cyan-500/15 text-cyan-200'
                    : 'border-slate-800 bg-[#050a17]/75 text-slate-300 hover:border-slate-600 hover:text-white'
                }`}
              >
                <span className="font-medium block whitespace-nowrap">{preset.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Parameter Sliders */}
      <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="bf-timing" className="font-medium text-slate-200">
              Start timing shift
            </label>
            <span className="font-mono text-cyan-300 tabular-nums">
              {TIMING_LABELS[draft.timingShift] ?? 'As planned'}
            </span>
          </div>
          <input
            id="bf-timing"
            type="range"
            min={-2}
            max={2}
            step={1}
            value={draft.timingShift}
            onChange={(e) =>
              setDraft((prev) => ({
                ...prev,
                timingShift: Number(e.target.value),
                presetId: null,
              }))
            }
            className="fx-slider mt-3"
          />
          <div className="mt-1.5 flex justify-between text-[11px] text-slate-500">
            <span>Accelerate</span>
            <span>As planned</span>
            <span>Delay & pilot</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="bf-buffer" className="font-medium text-slate-200">
              Preparation & financial buffer
            </label>
            <span className="font-mono text-cyan-300 tabular-nums">{draft.preparationBuffer}%</span>
          </div>
          <input
            id="bf-buffer"
            type="range"
            min={10}
            max={100}
            step={1}
            value={draft.preparationBuffer}
            onChange={(e) =>
              setDraft((prev) => ({
                ...prev,
                preparationBuffer: Number(e.target.value),
                presetId: null,
              }))
            }
            className="fx-slider mt-3"
          />
          <div className="mt-1.5 flex justify-between text-[11px] text-slate-500">
            <span>Minimal reserve</span>
            <span>Comfortable runway</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="bf-support" className="font-medium text-slate-200">
              Mentor & network strength
            </label>
            <span className="font-mono text-cyan-300 tabular-nums">{draft.supportNetwork}%</span>
          </div>
          <input
            id="bf-support"
            type="range"
            min={10}
            max={100}
            step={1}
            value={draft.supportNetwork}
            onChange={(e) =>
              setDraft((prev) => ({
                ...prev,
                supportNetwork: Number(e.target.value),
                presetId: null,
              }))
            }
            className="fx-slider mt-3"
          />
          <div className="mt-1.5 flex justify-between text-[11px] text-slate-500">
            <span>Solo execution</span>
            <span>Strong advisors</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="bf-volatility" className="font-medium text-slate-200">
              External environment volatility
            </label>
            <span className="font-mono text-cyan-300 tabular-nums">{draft.marketVolatility}%</span>
          </div>
          <input
            id="bf-volatility"
            type="range"
            min={10}
            max={100}
            step={1}
            value={draft.marketVolatility}
            onChange={(e) =>
              setDraft((prev) => ({
                ...prev,
                marketVolatility: Number(e.target.value),
                presetId: null,
              }))
            }
            className="fx-slider mt-3"
          />
          <div className="mt-1.5 flex justify-between text-[11px] text-slate-500">
            <span>Calm market</span>
            <span>High turbulence</span>
          </div>
        </div>
      </div>

      {/* Custom Small Assumption Input */}
      <div className="mt-6">
        <label htmlFor="bf-custom" className="block text-xs font-medium text-slate-200">
          Change one specific assumption (optional)
        </label>
        <input
          id="bf-custom"
          type="text"
          value={draft.customTweak}
          onChange={(e) =>
            setDraft((prev) => ({
              ...prev,
              customTweak: e.target.value,
              presetId: null,
            }))
          }
          placeholder="e.g., Secure one anchor client contract before resigning, or delay relocation by 6 months"
          className="mt-2 w-full rounded-lg border border-slate-700/80 bg-[#050a17]/90 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
        />
      </div>

      {/* Action Footer */}
      <div className="mt-6 flex flex-col-reverse gap-3 border-t border-slate-800/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleResetBaseline}
            disabled={isRegenerating}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset to baseline
          </button>
          {currentResult.butterflyDeltaNote && (
            <p className="hidden text-xs text-slate-400 lg:block">
              {currentResult.butterflyDeltaNote}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => onRegenerate(draft)}
          disabled={isRegenerating}
          className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 ${
            hasPendingChange
              ? 'bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 shadow-[0_10px_28px_-8px_rgba(34,211,238,0.5)] hover:brightness-110'
              : 'bg-slate-800 hover:bg-slate-700'
          }`}
        >
          <RefreshCw className={`h-4 w-4 ${isRegenerating ? 'animate-spin' : ''}`} />
          {isRegenerating ? 'Recalculating…' : 'Regenerate Scenarios'}
        </button>
      </div>
      {currentResult.butterflyDeltaNote && (
        <p className="mt-3 text-xs text-slate-400 lg:hidden">{currentResult.butterflyDeltaNote}</p>
      )}
    </section>
  );
}
