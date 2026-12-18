import { ArrowRight, History, RotateCcw, Wand2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { EXAMPLE_PRESETS } from '../data/presets';
import {
  DecisionCategory,
  DecisionInput,
  RiskTolerance,
  TimeHorizon,
} from '../types/simulation';

interface SimulatorFormProps {
  initialValues: DecisionInput;
  historyCount: number;
  onSubmit: (input: DecisionInput) => void;
  onReset: () => void;
  onOpenHistory: () => void;
}

const CATEGORIES: DecisionCategory[] = [
  'Career',
  'Education',
  'Business',
  'Finance',
  'Personal Life',
  'Technology',
];

const HORIZONS: TimeHorizon[] = ['6 months', '1 year', '3 years', '5 years'];

const RISK_LEVELS: RiskTolerance[] = ['Low', 'Medium', 'High'];

export function SimulatorForm({
  initialValues,
  historyCount,
  onSubmit,
  onReset,
  onOpenHistory,
}: SimulatorFormProps) {
  const [form, setForm] = useState<DecisionInput>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof DecisionInput, string>>>({});
  const [exampleIndex, setExampleIndex] = useState(0);

  const updateField = <K extends keyof DecisionInput>(key: K, value: DecisionInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleLoadExample = (presetIdx?: number) => {
    const idx = presetIdx !== undefined ? presetIdx : exampleIndex;
    const chosen = EXAMPLE_PRESETS[idx % EXAMPLE_PRESETS.length];
    setForm({ ...chosen.input });
    setErrors({});
    setExampleIndex((idx + 1) % EXAMPLE_PRESETS.length);
  };

  const handleClear = () => {
    const cleared: DecisionInput = {
      title: '',
      category: 'Career',
      currentSituation: '',
      decision: '',
      expectedGoal: '',
      timeHorizon: '1 year',
      riskTolerance: 'Medium',
    };
    setForm(cleared);
    setErrors({});
    onReset();
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof DecisionInput, string>> = {};
    if (!form.title.trim() || form.title.trim().length < 4) {
      nextErrors.title = 'Enter a short title describing your decision.';
    }
    if (!form.currentSituation.trim() || form.currentSituation.trim().length < 15) {
      nextErrors.currentSituation = 'Share brief context about your current situation (at least 15 characters).';
    }
    if (!form.decision.trim() || form.decision.trim().length < 15) {
      nextErrors.decision = 'Describe the decision you are considering (at least 15 characters).';
    }
    if (!form.expectedGoal.trim() || form.expectedGoal.trim().length < 10) {
      nextErrors.expectedGoal = 'State the outcome you hope to achieve.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...form,
      title: form.title.trim(),
      currentSituation: form.currentSituation.trim(),
      decision: form.decision.trim(),
      expectedGoal: form.expectedGoal.trim(),
    });
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14 animate-fade-slide-in">
      {/* Header Row */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-cyan-300">Decision Simulator</p>
          <h1 className="font-display mt-1.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Model a Real-Life Decision
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
            Provide clear context below to generate best-case, most-likely, and worst-case
            scenarios, hidden consequences, alternative paths, and Butterfly Effect controls.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleLoadExample()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Wand2 className="h-3.5 w-3.5 text-cyan-300" />
            Example Simulation
          </button>
          <button
            type="button"
            onClick={onOpenHistory}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
          >
            <History className="h-3.5 w-3.5 text-slate-400" />
            History{historyCount > 0 ? ` (${historyCount})` : ''}
          </button>
        </div>
      </div>

      {/* Quick Preset Strip */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs text-slate-400">Quick fill:</span>
        {EXAMPLE_PRESETS.map((preset, idx) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => handleLoadExample(idx)}
            className="rounded-md bg-slate-900/80 border border-slate-800 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {preset.input.category}: {preset.shortLabel.split(' ').slice(0, 4).join(' ')}
          </button>
        ))}
      </div>

      {/* Main Form Surface */}
      <form onSubmit={handleSubmit} noValidate className="glass-panel mt-7 rounded-2xl p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Decision Title */}
          <div className="md:col-span-2">
            <label htmlFor="decision-title" className="block text-sm font-medium text-slate-200">
              Decision title
            </label>
            <input
              id="decision-title"
              type="text"
              value={form.title}
              onChange={(e) => updateField('title', e.target.value)}
              placeholder="e.g., Leave senior engineering job to launch an AI SaaS startup"
              className={`mt-2 w-full rounded-lg border bg-[#050a17]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none ${
                errors.title ? 'border-rose-400/70' : 'border-slate-700/80'
              }`}
            />
            {errors.title && <p className="mt-1.5 text-xs text-rose-300">{errors.title}</p>}
          </div>

          {/* Decision Category */}
          <div className="md:col-span-2">
            <span className="block text-sm font-medium text-slate-200">Decision category</span>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6">
              {CATEGORIES.map((category) => {
                const active = form.category === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => updateField('category', category)}
                    className={`rounded-lg border px-3 py-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'border-cyan-400/70 bg-cyan-500/15 text-cyan-200'
                        : 'border-slate-800 bg-[#050a17]/75 text-slate-300 hover:border-slate-600 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Current Situation */}
          <div className="md:col-span-2">
            <label
              htmlFor="current-situation"
              className="block text-sm font-medium text-slate-200"
            >
              Current situation
            </label>
            <textarea
              id="current-situation"
              rows={3}
              value={form.currentSituation}
              onChange={(e) => updateField('currentSituation', e.target.value)}
              placeholder="Summarize where you stand today—income, savings, experience, constraints, or timeline pressures."
              className={`mt-2 w-full rounded-lg border bg-[#050a17]/90 px-4 py-3 text-sm leading-relaxed text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none ${
                errors.currentSituation ? 'border-rose-400/70' : 'border-slate-700/80'
              }`}
            />
            {errors.currentSituation && (
              <p className="mt-1.5 text-xs text-rose-300">{errors.currentSituation}</p>
            )}
          </div>

          {/* Decision You Are Considering */}
          <div className="md:col-span-2">
            <label htmlFor="decision-detail" className="block text-sm font-medium text-slate-200">
              Decision you are considering
            </label>
            <textarea
              id="decision-detail"
              rows={3}
              value={form.decision}
              onChange={(e) => updateField('decision', e.target.value)}
              placeholder="Describe the specific choice or commitment you are evaluating."
              className={`mt-2 w-full rounded-lg border bg-[#050a17]/90 px-4 py-3 text-sm leading-relaxed text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none ${
                errors.decision ? 'border-rose-400/70' : 'border-slate-700/80'
              }`}
            />
            {errors.decision && (
              <p className="mt-1.5 text-xs text-rose-300">{errors.decision}</p>
            )}
          </div>

          {/* Expected Goal */}
          <div className="md:col-span-2">
            <label htmlFor="expected-goal" className="block text-sm font-medium text-slate-200">
              Expected goal
            </label>
            <textarea
              id="expected-goal"
              rows={2}
              value={form.expectedGoal}
              onChange={(e) => updateField('expectedGoal', e.target.value)}
              placeholder="What does success look like if this decision works out well?"
              className={`mt-2 w-full rounded-lg border bg-[#050a17]/90 px-4 py-3 text-sm leading-relaxed text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none ${
                errors.expectedGoal ? 'border-rose-400/70' : 'border-slate-700/80'
              }`}
            />
            {errors.expectedGoal && (
              <p className="mt-1.5 text-xs text-rose-300">{errors.expectedGoal}</p>
            )}
          </div>

          {/* Time Horizon */}
          <div>
            <span className="block text-sm font-medium text-slate-200">Time horizon</span>
            <div className="mt-2 grid grid-cols-2 gap-2 rounded-lg bg-[#050a17]/80 p-1 sm:grid-cols-4 border border-slate-800">
              {HORIZONS.map((h) => {
                const active = form.timeHorizon === h;
                return (
                  <button
                    key={h}
                    type="button"
                    onClick={() => updateField('timeHorizon', h)}
                    className={`rounded-md px-2.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-blue-500/25 text-cyan-200'
                        : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {h}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Risk Tolerance */}
          <div>
            <span className="block text-sm font-medium text-slate-200">Risk tolerance</span>
            <div className="mt-2 grid grid-cols-3 gap-2 rounded-lg bg-[#050a17]/80 p-1 border border-slate-800">
              {RISK_LEVELS.map((level) => {
                const active = form.riskTolerance === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => updateField('riskTolerance', level)}
                    className={`rounded-md px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? level === 'High'
                          ? 'bg-violet-500/25 text-violet-200'
                          : level === 'Low'
                          ? 'bg-cyan-500/25 text-cyan-200'
                          : 'bg-blue-500/25 text-blue-200'
                        : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Form Footer Actions */}
        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-800/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 px-4 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear & Reset
            </button>
            <p className="hidden text-xs text-slate-500 sm:block">
              Saved locally in your browser.
            </p>
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 via-cyan-500 to-violet-500 px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_36px_-10px_rgba(34,211,238,0.5)] transition-all duration-200 hover:brightness-110 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Analyze My Future
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
