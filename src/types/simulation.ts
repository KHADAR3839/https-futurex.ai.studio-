export type DecisionCategory =
  | 'Career'
  | 'Education'
  | 'Business'
  | 'Finance'
  | 'Personal Life'
  | 'Technology';

export type TimeHorizon = '6 months' | '1 year' | '3 years' | '5 years';

export type RiskTolerance = 'Low' | 'Medium' | 'High';

export interface DecisionInput {
  title: string;
  category: DecisionCategory;
  currentSituation: string;
  decision: string;
  expectedGoal: string;
  timeHorizon: TimeHorizon;
  riskTolerance: RiskTolerance;
}

export interface ButterflyModifiers {
  /** -2 (Earlier launch/move) to +2 (Delayed start) */
  timingShift: number;
  /** 0 (Minimal) to 100 (Strong safety buffer / runway) */
  preparationBuffer: number;
  /** 0 (Solo effort) to 100 (Strong mentor / network support) */
  supportNetwork: number;
  /** 0 (Calm environment) to 100 (High external volatility) */
  marketVolatility: number;
  /** Optional single small assumption changed by user */
  customTweak: string;
  /** Selected preset tweak label if active */
  presetId: string | null;
}

export interface ScenarioBranch {
  id: 'best' | 'most-likely' | 'worst';
  title: string;
  summary: string;
  probabilityWeight: number;
  headlineMetricLabel: string;
  headlineMetricValue: string;
  outcomes: string[];
  keyDrivers: string[]; // Opportunities (best), Factors/Assumptions (most-likely), Risks (worst)
  secondaryPoints: string[]; // Advantages (best), Assumptions (most-likely), Challenges (worst)
}

export interface RiskProfile {
  riskScore: number; // 0-100
  opportunityScore: number; // 0-100
  uncertaintyScore: number; // 0-100
  uncertaintyLabel: 'Low' | 'Moderate' | 'Elevated' | 'High';
  riskLevelLabel: 'Contained' | 'Balanced' | 'Elevated' | 'High Exposure';
  opportunityLevelLabel: 'Incremental' | 'Strong' | 'Breakout' | 'Transformative';
  breakdown: {
    factor: string;
    score: number;
    category: 'risk' | 'opportunity';
  }[];
}

export interface TimelinePoint {
  period: string;
  monthIndex: number;
  bestCase: number;
  mostLikely: number;
  worstCase: number;
  milestoneTitle: string;
  milestoneDetail: string;
  watchpoint: string;
}

export interface AlternativeDecision {
  id: string;
  title: string;
  strategyType: string;
  description: string;
  advantages: string[];
  disadvantages: string[];
  estimatedRiskShift: number; // negative means lower risk
  estimatedUpsideShift: number;
}

export interface HiddenConsequence {
  title: string;
  impact: 'Positive' | 'Trade-off' | 'Caution';
  horizon: string;
  description: string;
}

export interface Recommendation {
  stance: 'Proceed with Safeguards' | 'Test Before Committing' | 'Strong Strategic Move' | 'Defer & Strengthen Base';
  summary: string;
  reasoning: string[];
  keyUncertainties: string[];
  immediateNextStep: string;
}

export interface SimulationResult {
  id: string;
  createdAt: string;
  input: DecisionInput;
  modifiers: ButterflyModifiers;
  dataSource: 'structured-simulation-model';
  disclaimer: string;
  scenarios: {
    best: ScenarioBranch;
    mostLikely: ScenarioBranch;
    worst: ScenarioBranch;
  };
  riskProfile: RiskProfile;
  timeline: TimelinePoint[];
  hiddenConsequences: HiddenConsequence[];
  alternatives: AlternativeDecision[];
  recommendation: Recommendation;
  butterflyDeltaNote?: string;
}

export interface SavedSimulationRecord {
  id: string;
  createdAt: string;
  title: string;
  category: DecisionCategory;
  timeHorizon: TimeHorizon;
  riskTolerance: RiskTolerance;
  riskScore: number;
  opportunityScore: number;
  result: SimulationResult;
}

export interface ExamplePreset {
  id: string;
  shortLabel: string;
  highlightOutcome: string;
  input: DecisionInput;
}

export interface ButterflyPresetOption {
  id: string;
  label: string;
  shortEffect: string;
  apply: Partial<ButterflyModifiers>;
}
