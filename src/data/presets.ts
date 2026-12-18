import { ButterflyModifiers, ButterflyPresetOption, ExamplePreset } from '../types/simulation';

export const DEFAULT_BUTTERFLY_MODIFIERS: ButterflyModifiers = {
  timingShift: 0,
  preparationBuffer: 55,
  supportNetwork: 50,
  marketVolatility: 45,
  customTweak: '',
  presetId: null,
};

export const EXAMPLE_PRESETS: ExamplePreset[] = [
  {
    id: 'ex-saas-startup',
    shortLabel: 'Leave Corporate Job to Launch AI Startup',
    highlightOutcome: 'High upside · Elevated cash-flow exposure',
    input: {
      title: 'Leave Senior Engineering Role to Start an AI SaaS Company',
      category: 'Business',
      currentSituation:
        'Working as a senior software engineer earning a stable salary with 10 months of personal savings and a validated prototype used by 18 beta testers.',
      decision:
        'Resign full-time in 60 days to build the product with one co-founder and pursue paying business customers before raising seed capital.',
      expectedGoal:
        'Reach $15K monthly recurring revenue within 12 months while building an independent, venture-scale company.',
      timeHorizon: '3 years',
      riskTolerance: 'High',
    },
  },
  {
    id: 'ex-masters-degree',
    shortLabel: 'Pursue MS in Data Science Abroad',
    highlightOutcome: 'Strong network lift · 2-year opportunity cost',
    input: {
      title: 'Relocate Abroad for a Two-Year Master’s Degree in Data Science',
      category: 'Education',
      currentSituation:
        'Two years into a business analyst role in a competitive local market. I have strong Python fundamentals but limited exposure to production ML systems.',
      decision:
        'Take an education loan covering 60% of tuition and move internationally for a full-time graduate program specializing in applied AI and analytics.',
      expectedGoal:
        'Transition into a senior ML engineer or analytics lead role globally within one year after graduating.',
      timeHorizon: '3 years',
      riskTolerance: 'Medium',
    },
  },
  {
    id: 'ex-career-pivot',
    shortLabel: 'Switch from Finance to Product Management',
    highlightOutcome: 'Balanced transition · Short-term title reset',
    input: {
      title: 'Pivot from Corporate Finance into Fintech Product Management',
      category: 'Career',
      currentSituation:
        'Five years in financial planning with deep domain knowledge in B2B billing and compliance, but no formal product ownership title on my resume.',
      decision:
        'Accept a lateral product operations role at a Series B fintech startup with a 10% base salary dip in exchange for direct roadmap ownership.',
      expectedGoal:
        'Become a senior product manager leading a core revenue product line within 18 to 24 months.',
      timeHorizon: '1 year',
      riskTolerance: 'Medium',
    },
  },
  {
    id: 'ex-property-vs-index',
    shortLabel: 'Invest $80K in Rental Property vs Index Funds',
    highlightOutcome: 'Cash-flow leverage · Illiquidity trade-off',
    input: {
      title: 'Allocate $80,000 Savings into a First Rental Property',
      category: 'Finance',
      currentSituation:
        'Holding $80,000 in high-yield savings alongside a retirement portfolio. Current monthly cash flow comfortably covers living expenses with zero high-interest debt.',
      decision:
        'Use $65,000 as a down payment on a suburban rental property and keep $15,000 in reserve instead of putting the full sum into diversified index ETFs.',
      expectedGoal:
        'Build long-term equity and generate steady net passive income with moderate downside risk.',
      timeHorizon: '5 years',
      riskTolerance: 'Low',
    },
  },
];

export const BUTTERFLY_PRESETS: ButterflyPresetOption[] = [
  {
    id: 'save-six-months',
    label: 'Add 6-month buffer',
    shortEffect: 'Stronger downside protection',
    apply: {
      preparationBuffer: 85,
      timingShift: 1,
      customTweak: 'Build an additional 6 months of financial and operational runway before committing.',
    },
  },
  {
    id: 'secure-mentor',
    label: 'Add experienced mentor',
    shortEffect: 'Higher odds of dodging traps',
    apply: {
      supportNetwork: 88,
      customTweak: 'Partner with a seasoned advisor who has navigated this exact transition before.',
    },
  },
  {
    id: 'start-part-time',
    label: 'Delay & pilot first',
    shortEffect: 'Lower immediate exposure',
    apply: {
      timingShift: 2,
      preparationBuffer: 75,
      customTweak: 'Delay full commitment to run a low-cost pilot and gather real-world evidence first.',
    },
  },
  {
    id: 'market-downturn',
    label: 'Stress-test downturn',
    shortEffect: 'Higher external volatility',
    apply: {
      marketVolatility: 86,
      preparationBuffer: 42,
      customTweak: 'Assume hiring freezes, slower customer sales cycles, and tighter funding conditions.',
    },
  },
  {
    id: 'accelerate-now',
    label: 'Move immediately',
    shortEffect: 'Speed gain, thinner margin',
    apply: {
      timingShift: -2,
      preparationBuffer: 32,
      customTweak: 'Execute immediately to capture early momentum before competitors or windows close.',
    },
  },
];
