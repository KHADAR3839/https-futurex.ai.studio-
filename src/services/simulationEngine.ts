import { DEFAULT_BUTTERFLY_MODIFIERS } from '../data/presets';
import {
  AlternativeDecision,
  ButterflyModifiers,
  DecisionCategory,
  DecisionInput,
  HiddenConsequence,
  Recommendation,
  RiskProfile,
  SimulationResult,
  TimeHorizon,
  TimelinePoint,
} from '../types/simulation';

/**
 * Modular Decision Intelligence Service Layer
 *
 * Currently runs a structured, deterministic simulation model locally so the MVP
 * operates smoothly with zero external latency or API dependency.
 * To connect a live AI backend later, swap the body of `runDecisionSimulation`
 * with a `fetch('/api/simulate', { method: 'POST', body: JSON.stringify({ input, modifiers }) })`
 * returning the same `SimulationResult` contract.
 */

interface CategoryBlueprint {
  baseRisk: number;
  baseOpportunity: number;
  baseUncertainty: number;
  bestHeadlineLabel: string;
  worstHeadlineLabel: string;
  likelyHeadlineLabel: string;
  bestUnit: (horizon: TimeHorizon) => string;
  worstUnit: (horizon: TimeHorizon) => string;
  likelyUnit: (horizon: TimeHorizon) => string;
  bestOutcomes: string[];
  bestOpportunities: string[];
  bestAdvantages: string[];
  worstOutcomes: string[];
  worstRisks: string[];
  worstChallenges: string[];
  likelyOutcomes: string[];
  likelyFactors: string[];
  likelyAssumptions: string[];
  riskFactors: string[];
  opportunityFactors: string[];
  hiddenConsequences: HiddenConsequence[];
  alternatives: AlternativeDecision[];
  milestones: { title: string; detail: string; watchpoint: string }[];
}

const CATEGORY_BLUEPRINTS: Record<DecisionCategory, CategoryBlueprint> = {
  Business: {
    baseRisk: 68,
    baseOpportunity: 82,
    baseUncertainty: 72,
    bestHeadlineLabel: 'Projected momentum',
    worstHeadlineLabel: 'Runway compression',
    likelyHeadlineLabel: 'Steady traction band',
    bestUnit: (h) => (h === '6 months' ? 'Early PMF signal' : h === '1 year' ? '3.4× revenue growth' : 'Category breakout'),
    worstUnit: (h) => (h === '6 months' ? 'Low conversion' : h === '1 year' ? 'Runway under 4 mo.' : 'Reset or pivot'),
    likelyUnit: (h) => (h === '6 months' ? 'First paying cohort' : h === '1 year' ? 'Disciplined growth' : 'Sustainable business'),
    bestOutcomes: [
      'Early adopters convert faster than modeled and refer adjacent teams through word of mouth.',
      'Your product positioning separates cleanly from incumbents, creating strong pricing power.',
      'Operating leverage turns positive earlier than planned, giving you options to grow without dilution.',
    ],
    bestOpportunities: [
      'Expand into a higher-retention enterprise tier once core workflow reliability is proven.',
      'Attract strategic advisors and talent drawn to tangible customer traction.',
      'Build proprietary workflow data that compounds defensibility over time.',
    ],
    bestAdvantages: [
      'Full decision velocity with no legacy approval chains slowing iteration.',
      'Direct customer feedback loops sharpen product intuition faster than traditional roles.',
      'Asymmetric equity upside if execution aligns with market timing.',
    ],
    worstOutcomes: [
      'Customer acquisition takes twice as long as expected while fixed costs steadily erode cash reserves.',
      'A well-funded competitor releases a bundled feature that weakens initial differentiation.',
      'Founder fatigue and constant uncertainty reduce strategic clarity during pivotal negotiations.',
    ],
    worstRisks: [
      'Premature scaling before repeat customer retention is verified.',
      'Concentration risk if early revenue depends on one or two anchor accounts.',
      'Extended dry spells forcing a distressed pivot or sudden return to employment.',
    ],
    worstChallenges: [
      'Balancing product engineering with relentless outbound sales and customer support.',
      'Maintaining household financial calm when monthly income becomes unpredictable.',
      'Separating polite beta tester praise from genuine willingness to pay.',
    ],
    likelyOutcomes: [
      'Progress unfolds unevenly: two or three months of slow iteration precede your first repeatable sales channel.',
      'Revenue builds modestly below your optimistic target, requiring tight scope discipline to reach stability.',
      'Even if the original concept shifts once, the operator skills and network gained materially raise future earning power.',
    ],
    likelyFactors: [
      'Weekly customer discovery discipline and speed of shipping feedback-driven fixes.',
      'Personal monthly burn rate relative to liquid cash buffer.',
      'Strength of initial distribution channel beyond personal contacts.',
    ],
    likelyAssumptions: [
      'You keep core operating expenses lean until recurring revenue covers basic survival costs.',
      'Market demand for the underlying problem remains steady over the next 12–18 months.',
      'Early partnerships stay aligned on scope, equity, and weekly execution pace.',
    ],
    riskFactors: ['Cash-flow runway', 'Distribution friction', 'Competitive response'],
    opportunityFactors: ['Asymmetric upside', 'Skill compounding', 'Network leverage'],
    hiddenConsequences: [
      {
        title: 'Identity & Social Shift',
        impact: 'Trade-off',
        horizon: '3–9 months',
        description:
          'Stepping outside an established company temporarily removes institutional status and predictable peer structure, which can feel isolating before new momentum builds.',
      },
      {
        title: 'Compounded Career Optionality',
        impact: 'Positive',
        horizon: '12–24 months',
        description:
          'Founders who ship real products and talk to buyers routinely qualify for senior leadership and product roles even if the venture itself stalls.',
      },
      {
        title: 'Decision Fatigue Spillover',
        impact: 'Caution',
        horizon: 'Ongoing',
        description:
          'Constant micro-decisions around pricing, legal setup, and survival can drain energy from personal relationships and creative deep work unless guarded.',
      },
    ],
    alternatives: [
      {
        id: 'alt-biz-1',
        title: 'Staged Side-Launch Until First $3K MRR',
        strategyType: 'De-risked validation',
        description:
          'Keep core income intact while dedicating structured evenings and weekends to converting unpaid testers into paying contracts before resigning.',
        advantages: [
          'Eliminates immediate personal cash-flow panic during early discovery.',
          'Forces ruthless prioritization on features buyers actually pay for.',
        ],
        disadvantages: [
          'Slower execution speed and higher short-term burnout risk.',
          'May miss a narrow first-mover window in a fast-shifting category.',
        ],
        estimatedRiskShift: -24,
        estimatedUpsideShift: -8,
      },
      {
        id: 'alt-biz-2',
        title: 'Paid Consulting Wedge Into Product',
        strategyType: 'Revenue-first bridge',
        description:
          'Sell fixed-scope implementation services around the problem first, using client revenue to fund the software product alongside real domain insight.',
        advantages: [
          'Generates cash from month one without raising outside capital.',
          'Exposes exact edge cases and procurement objections early.',
        ],
        disadvantages: [
          'Easy to get trapped in custom agency work that delays product scale.',
          'Lower margin until repetitive delivery becomes software.',
        ],
        estimatedRiskShift: -18,
        estimatedUpsideShift: -5,
      },
      {
        id: 'alt-biz-3',
        title: 'Negotiate a 6-Month Sabbatical or Part-Time Arrangement',
        strategyType: 'Protected experimentation',
        description:
          'Request reduced hours or unpaid leave from your current employer to sprint full-time with a pre-negotiated safety net.',
        advantages: [
          'Preserves a soft landing and institutional relationship if hypotheses fail.',
          'Provides daytime focus to test sales cycles realistically.',
        ],
        disadvantages: [
          'Employer IP agreements may require strict legal clearance beforehand.',
          'Not all managers approve extended leave or reduced schedules.',
        ],
        estimatedRiskShift: -15,
        estimatedUpsideShift: 4,
      },
    ],
    milestones: [
      {
        title: 'Validation & Positioning Gate',
        detail: 'Confirm that strangers will commit budget or signed letters of intent rather than casual compliments.',
        watchpoint: 'Watch for rising excitement paired with zero paid conversions.',
      },
      {
        title: 'Distribution Rhythm',
        detail: 'Identify one repeatable acquisition loop that reliably produces qualified conversations every week.',
        watchpoint: 'Avoid rebuilding features to escape uncomfortable outbound conversations.',
      },
      {
        title: 'Unit Economics Clarity',
        detail: 'Measure retention, churn, and cost to support each active account across multiple billing cycles.',
        watchpoint: 'Track gross margin and founder hours per customer closely.',
      },
      {
        title: 'Scale or Recalibrate Point',
        detail: 'Decide whether to raise growth capital, expand headcount, optimize profitability, or pivot positioning.',
        watchpoint: 'Keep a pre-written minimum runway threshold to protect optionality.',
      },
    ],
  },
  Career: {
    baseRisk: 46,
    baseOpportunity: 74,
    baseUncertainty: 52,
    bestHeadlineLabel: 'Role acceleration',
    worstHeadlineLabel: 'Stalled transition',
    likelyHeadlineLabel: 'Measured advancement',
    bestUnit: (h) => (h === '6 months' ? 'Fast ramp & trust' : h === '1 year' ? 'Scope expansion' : 'Senior leadership track'),
    worstUnit: (h) => (h === '6 months' ? 'Skill mismatch' : h === '1 year' ? 'Flat compensation' : 'Lateral backtrack'),
    likelyUnit: (h) => (h === '6 months' ? 'Solid onboarding' : h === '1 year' ? 'Credible new title' : 'Durable career pivot'),
    bestOutcomes: [
      'Your cross-functional background stands out immediately, shortening the ramp to visible leadership wins.',
      'Sponsoring managers expand your scope ahead of schedule, accelerating compensation recovery and growth.',
      'You build a versatile career narrative that opens higher-tier opportunities across multiple industries.',
    ],
    bestOpportunities: [
      'Lead a flagship cross-team initiative within your first two quarters to cement credibility.',
      'Connect your prior domain expertise directly to revenue outcomes that peers often overlook.',
      'Build strong executive visibility with mentors outside your immediate reporting line.',
    ],
    bestAdvantages: [
      'High transferability of core analytical, communication, and execution habits.',
      'Stronger long-term ceiling compared to remaining in a flattening role.',
      'Renewed motivation and learning velocity during peak career years.',
    ],
    worstOutcomes: [
      'Organizational restructuring or leadership turnover removes the manager who championed your transition.',
      'Unspoken cultural expectations create early friction before you earn enough internal trust.',
      'Short-term pay dip lingers longer than budgeted if promotion cycles tighten.',
    ],
    worstRisks: [
      'Over-indexing on role title while overlooking team stability and mentorship quality.',
      'Burnout caused by trying to prove competence twice as hard during the first 180 days.',
      'Limited bargaining leverage if external hiring cools down mid-transition.',
    ],
    worstChallenges: [
      'Navigating the temporary humbling feeling of being the newest learner in the room.',
      'Translating past accomplishments into the new discipline’s vocabulary.',
      'Maintaining clear boundaries when proving commitment to a new team.',
    ],
    likelyOutcomes: [
      'Months one through four feel steeper than expected, followed by steady confidence as core workflows click.',
      'Compensation stabilizes near your prior baseline inside 12–18 months with a notably wider trajectory ahead.',
      'Your hybrid background becomes a genuine differentiator rather than a disadvantage during reviews.',
    ],
    likelyFactors: [
      'Direct mentorship quality and clarity of 90-day success metrics with your new manager.',
      'Willingness to document tangible impact every month rather than waiting for annual reviews.',
      'Financial comfort absorbing any temporary title or compensation reset.',
    ],
    likelyAssumptions: [
      'Your target company sustains steady headcount and roadmap priorities during your ramp window.',
      'You invest deliberate weekly time closing key technical or domain knowledge gaps.',
      'You maintain strong relationships with former colleagues to keep fallback options warm.',
    ],
    riskFactors: ['Manager & reorg risk', 'Short-term pay gap', 'Imposter friction'],
    opportunityFactors: ['Ceiling expansion', 'Skill portability', 'Network refresh'],
    hiddenConsequences: [
      {
        title: 'Recalibrated Peer Network',
        impact: 'Positive',
        horizon: '6–18 months',
        description:
          'Stepping into a new discipline changes the rooms you enter and subtly expands your future deal flow, referrals, and perspectives.',
      },
      {
        title: 'Loss of Institutional Shortcuts',
        impact: 'Trade-off',
        horizon: '0–6 months',
        description:
          'In your current role you know exactly who to ask and how systems break; starting fresh briefly slows everyday efficiency.',
      },
      {
        title: 'Compounding Resume Story',
        impact: 'Positive',
        horizon: '2+ years',
        description:
          'Combining two complementary domains creates a rarer profile than climbing purely vertically inside one narrow track.',
      },
    ],
    alternatives: [
      {
        id: 'alt-car-1',
        title: 'Internal Hybrid Transfer Before Leaving',
        strategyType: 'Low-friction bridge',
        description:
          'Pitch a dual-scope project inside your current company to build proof of execution in the target discipline while keeping tenure and pay.',
        advantages: [
          'Retains existing political capital, compensation, and benefits.',
          'Tests daily enjoyment of the new work before making an irreversible move.',
        ],
        disadvantages: [
          'Internal politics can slow formal title changes for a year or more.',
          'Peers may keep viewing you through your previous job label.',
        ],
        estimatedRiskShift: -19,
        estimatedUpsideShift: -6,
      },
      {
        id: 'alt-car-2',
        title: 'Targeted Upskilling Sprint + Direct Mid-Level Jump',
        strategyType: 'Preparation upgrade',
        description:
          'Spend 90 days building a rigorous portfolio project and networking with hiring managers to skip the lateral salary dip.',
        advantages: [
          'Improves negotiating leverage and avoids taking a step backward in pay.',
          'Verifies which companies truly value your domain background.',
        ],
        disadvantages: [
          'Delays real-world experience inside the new function by one quarter.',
          'Portfolio work rarely matches the messy complexity of live team dynamics.',
        ],
        estimatedRiskShift: -12,
        estimatedUpsideShift: 5,
      },
      {
        id: 'alt-car-3',
        title: 'Advisory / Freelance Bridge in Target Domain',
        strategyType: 'External proof',
        description:
          'Take on small side engagements solving problems in the target space to collect concrete case studies before interviewing full-time.',
        advantages: [
          'Generates tangible outcomes and testimonials rapidly.',
          'Low personal risk while sharpening practical judgment.',
        ],
        disadvantages: [
          'Requires high energy outside primary job hours.',
          'Conflict-of-interest policies may limit client choices.',
        ],
        estimatedRiskShift: -14,
        estimatedUpsideShift: 2,
      },
    ],
    milestones: [
      {
        title: 'First 90-Day Trust Anchor',
        detail: 'Ship one high-visibility improvement aligned directly with your manager’s top quarterly goal.',
        watchpoint: 'Listen deeply to historical context before proposing sweeping changes.',
      },
      {
        title: 'Core Fluency Checkpoint',
        detail: 'Operate independently on core rituals, tooling, and stakeholder debates without constant translation.',
        watchpoint: 'Track recurring bottlenecks and close knowledge gaps deliberately.',
      },
      {
        title: 'Scope & Impact Review',
        detail: 'Present quantified results from your hybrid perspective ahead of formal compensation cycles.',
        watchpoint: 'Do not assume strong work automatically advertises itself to executives.',
      },
      {
        title: 'Next-Horizon Positioning',
        detail: 'Confirm whether internal progression matches your timeline or whether external visibility should expand.',
        watchpoint: 'Keep your external narrative updated even when satisfied.',
      },
    ],
  },
  Education: {
    baseRisk: 54,
    baseOpportunity: 78,
    baseUncertainty: 58,
    bestHeadlineLabel: 'Placement trajectory',
    worstHeadlineLabel: 'Debt drag exposure',
    likelyHeadlineLabel: 'Gradual credential lift',
    bestUnit: (h) => (h === '6 months' ? 'Strong cohort fit' : h === '1 year' ? 'Top internship offer' : 'Global career lift'),
    worstUnit: (h) => (h === '6 months' ? 'Adjustment strain' : h === '1 year' ? 'Slow recruiting' : 'Heavy loan repayment'),
    likelyUnit: (h) => (h === '6 months' ? 'Foundational mastery' : h === '1 year' ? 'Solid project portfolio' : 'Net positive ROI'),
    bestOutcomes: [
      'You secure a high-signal internship or research lab role that converts directly into a full-time offer before graduation.',
      'Your cohort and alumni network open global doors that self-study alone would take years to unlock.',
      'Stronger technical foundations compound into faster promotion velocity and international mobility.',
    ],
    bestOpportunities: [
      'Publish or ship applied capstone work with faculty or industry partners to differentiate past pure coursework.',
      'Use university career channels and geographic proximity to interview directly with target teams.',
      'Build lasting cross-border friendships and peer accountability across your specialty.',
    ],
    bestAdvantages: [
      'Structured environment designed specifically for deep focus and rapid skill acquisition.',
      'Globally legible credential that reduces early-stage resume screening friction.',
      'Clear transition window to pivot industries, geographies, or technical depth.',
    ],
    worstOutcomes: [
      'A slower recruiting cycle forces compromise on initial role fit while loan interest begins accruing.',
      'Living and relocation costs exceed original estimates, squeezing mental bandwidth during exam periods.',
      'Heavy theoretical focus leaves practical production skills rusty without deliberate side projects.',
    ],
    worstRisks: [
      'Borrowing heavily assuming best-case starting salaries immediately post-graduation.',
      'Two years out of the full-time workforce while peers accumulate hands-on promotion experience.',
      'Visa or regional work-authorization policy shifts altering post-study hiring demand.',
    ],
    worstChallenges: [
      'Adapting simultaneously to intense coursework, cultural transition, and competitive job recruiting.',
      'Avoiding passive GPA optimization at the expense of real portfolio building.',
      'Managing long-distance ties with family and established support circles.',
    ],
    likelyOutcomes: [
      'Academic work provides reliable structure, while your actual job outcomes depend heavily on proactive networking and side projects.',
      'Earnings take 18–36 months post-graduation to clearly surpass the combined cost of tuition and paused income.',
      'You gain broadened confidence, cross-cultural fluency, and stronger long-term adaptability.',
    ],
    likelyFactors: [
      'Total debt-to-expected-starting-salary ratio and scholarship offset.',
      'Quality of practical internships, teaching assistantships, and career placement support.',
      'Proactive outreach started months before final-semester recruiting peaks.',
    ],
    likelyAssumptions: [
      'You stay actively engaged in applied projects alongside required coursework.',
      'Tuition, housing, and living costs stay within your planned contingency band.',
      'Hiring demand in your target specialty remains healthy upon completion.',
    ],
    riskFactors: ['Debt burden', 'Opportunity cost', 'Market timing'],
    opportunityFactors: ['Global credential', 'Alumni density', 'Structured mastery'],
    hiddenConsequences: [
      {
        title: 'Expanded Geographic Identity',
        impact: 'Positive',
        horizon: '1–5 years',
        description:
          'Living and studying in a new environment permanently widens where you feel comfortable building a career and community.',
      },
      {
        title: 'Delayed Compounding Earnings',
        impact: 'Trade-off',
        horizon: '0–3 years',
        description:
          'Two paused salary years combined with loan payments quietly postpone other life milestones like home equity or early investing.',
      },
      {
        title: 'Permanent Peer Cohort',
        impact: 'Positive',
        horizon: '3+ years',
        description:
          'Classmates often evolve into startup co-founders, hiring managers, and lifelong collaborators long after lectures fade.',
      },
    ],
    alternatives: [
      {
        id: 'alt-edu-1',
        title: 'Part-Time or Online Accredited Degree While Working',
        strategyType: 'Zero income pause',
        description:
          'Enroll in a flexible program from a respected institution while keeping full-time pay and applying lessons directly at work.',
        advantages: [
          'Preserves salary compounding and drastically slashes total debt exposure.',
          'Lets you test concepts immediately on live production problems.',
        ],
        disadvantages: [
          'Weaker immersive campus networking and international relocation pathway.',
          'Requires disciplined nights-and-weekends stamina for 2–3 years.',
        ],
        estimatedRiskShift: -22,
        estimatedUpsideShift: -10,
      },
      {
        id: 'alt-edu-2',
        title: 'Defer 1 Year to Target Scholarships & Savings',
        strategyType: 'Balance-sheet boost',
        description:
          'Use an extra cycle to strengthen test scores, secure employer sponsorship or merit aid, and enter with smaller loans.',
        advantages: [
          'Lowers monthly financial pressure and post-graduation break-even window.',
          'Adds one more year of practical industry experience before recruiting.',
        ],
        disadvantages: [
          'Postpones graduation and career pivot by twelve months.',
          'Requires sustaining application momentum for another year.',
        ],
        estimatedRiskShift: -16,
        estimatedUpsideShift: -2,
      },
      {
        id: 'alt-edu-3',
        title: 'Intensive Industry Apprenticeship + Open Portfolio',
        strategyType: 'Direct execution path',
        description:
          'Skip formal tuition completely in favor of targeted certifications, open-source contributions, and direct mentorship.',
        advantages: [
          'Near-zero financial risk and immediate real-world artifact creation.',
          'Faster feedback loop on exact employer skill demands.',
        ],
        disadvantages: [
          'Lacks formal visa pathway and institutional credential filtering.',
          'Requires exceptional self-discipline without structured deadlines.',
        ],
        estimatedRiskShift: -14,
        estimatedUpsideShift: -12,
      },
    ],
    milestones: [
      {
        title: 'Financial & Relocation Setup',
        detail: 'Lock down tuition funding, emergency reserves, and realistic monthly housing budgets before departure.',
        watchpoint: 'Currency swings and hidden setup fees often add 10–15% upfront.',
      },
      {
        title: 'Applied Portfolio Momentum',
        detail: 'Ship two verifiable real-world projects and start informational coffee chats early in term one.',
        watchpoint: 'Grades open doors slightly; demonstrable work closes offers.',
      },
      {
        title: 'Recruiting & Internship Conversion',
        detail: 'Convert summer or capstone experience into a high-trust network and full-time pipeline.',
        watchpoint: 'Track regional work authorization deadlines months in advance.',
      },
      {
        title: 'Post-Study ROI Crossover',
        detail: 'Rebalance debt repayment against aggressive skill growth and long-term compensation goals.',
        watchpoint: 'Avoid lifestyle inflation during the first year of post-grad pay.',
      },
    ],
  },
  Finance: {
    baseRisk: 52,
    baseOpportunity: 68,
    baseUncertainty: 55,
    bestHeadlineLabel: 'Compounded upside',
    worstHeadlineLabel: 'Liquidity drawdown',
    likelyHeadlineLabel: 'Balanced wealth band',
    bestUnit: (h) => (h === '6 months' ? 'Smooth cash flow' : h === '1 year' ? 'Positive equity lift' : 'Strong compounding'),
    worstUnit: (h) => (h === '6 months' ? 'Unexpected repairs' : h === '1 year' ? 'Negative cash carry' : 'Illiquidity crunch'),
    likelyUnit: (h) => (h === '6 months' ? 'Capital stabilized' : h === '1 year' ? 'Steady net yield' : 'Resilient asset base'),
    bestOutcomes: [
      'Asset appreciation combines with reliable recurring yield, steadily expanding net worth without sacrificing sleep.',
      'Financing terms improve mid-horizon, letting you refinance and widen monthly free cash flow.',
      'Discipline during early volatility leaves you holding durable inflation-hedged equity.',
    ],
    bestOpportunities: [
      'Reinvest positive net cash flow systematically into diversified liquid holdings to balance concentration.',
      'Use favorable tax deductions and depreciation rules strictly within compliant planning.',
      'Build repeatable capital allocation intuition applicable to larger future decisions.',
    ],
    bestAdvantages: [
      'Controlled leverage amplifies steady equity growth over multi-year cycles.',
      'Tangible cash-flow diversification away from earned employment income.',
      'Stronger protection against prolonged inflation compared to idle cash.',
    ],
    worstOutcomes: [
      'Back-to-back maintenance expenses, vacancies, or market drawdowns consume emergency reserves unexpectedly.',
      'Interest rates stay elevated longer than assumed, compressing net returns relative to simpler benchmarks.',
      'Needing rapid cash for a family or career event forces an exit during an unfavorable pricing window.',
    ],
    worstRisks: [
      'Concentrating too large a share of liquid net worth into a single illiquid position.',
      'Underestimating friction costs: taxes, insurance increases, transaction fees, and downtime.',
      'Emotional decision-making during temporary paper drawdowns.',
    ],
    worstChallenges: [
      'Active administrative overhead when unexpected tenant, market, or compliance issues arise.',
      'Distinguishing gross headline yield from true after-tax, after-time net return.',
      'Patience during quiet early years before compounding feels tangible.',
    ],
    likelyOutcomes: [
      'Actual net returns trail optimistic spreadsheet models slightly after routine friction costs, while still building meaningful equity.',
      'Years one and two require attentive cash-flow buffering before operations settle into predictable rhythm.',
      'Your final outcome depends more on staying solvent through bumpy quarters than picking the exact entry month.',
    ],
    likelyFactors: [
      'Size of liquid reserve left untouched after completing the initial capital deployment.',
      'True all-in financing cost, insurance stability, and realistic vacancy assumptions.',
      'Ability to hold the allocation calmly across your full intended time horizon.',
    ],
    likelyAssumptions: [
      'Your core household income remains steady enough to prevent forced selling.',
      'Major surprise expenses stay within budgeted annual reserve allocations.',
      'You avoid chasing short-term speculative tweaks after committing capital.',
    ],
    riskFactors: ['Liquidity lock-up', 'Hidden friction costs', 'Rate sensitivity'],
    opportunityFactors: ['Inflation hedge', 'Recurring cash flow', 'Compounded equity'],
    hiddenConsequences: [
      {
        title: 'Time & Attention Overhead',
        impact: 'Trade-off',
        horizon: 'Ongoing',
        description:
          'Active investments consume subtle mental bandwidth through bookkeeping, maintenance, and monitoring—an invisible cost against passive alternatives.',
      },
      {
        title: 'Behavioral Discipline Gain',
        impact: 'Positive',
        horizon: '1–5 years',
        description:
          'Stewarding meaningful capital through real market cycles sharpens emotional composure and reduces impulsive future bets.',
      },
      {
        title: 'Reduced Career Flexibility',
        impact: 'Caution',
        horizon: '1–3 years',
        description:
          'Tying up cash reserves can make it slightly harder to seize an unexpected career pivot, sabbatical, or relocation opportunity.',
      },
    ],
    alternatives: [
      {
        id: 'alt-fin-1',
        title: 'Split 60/40 Between Index ETFs & Yield Reserve',
        strategyType: 'Liquid diversification',
        description:
          'Deploy capital across low-cost diversified equities and liquid fixed income without debt, transaction drag, or active upkeep.',
        advantages: [
          'Instant liquidity if life or career plans change unexpectedly.',
          'Near-zero ongoing management effort and transparent historical volatility.',
        ],
        disadvantages: [
          'No controlled leverage or direct operational value-add.',
          'Shorter-term mark-to-market swings remain visibly emotional.',
        ],
        estimatedRiskShift: -21,
        estimatedUpsideShift: -9,
      },
      {
        id: 'alt-fin-2',
        title: 'Phased Entry With Larger Cash Cushion',
        strategyType: 'Buffer-first pacing',
        description:
          'Commit a smaller initial stake while holding a 20–25% dedicated reserve specifically for shocks and opportunistic rebalancing.',
        advantages: [
          'Eliminates stress from early surprise expenses or market dips.',
          'Preserves flexibility to add capital selectively if pricing softens.',
        ],
        disadvantages: [
          'Mild cash drag if assets rally sharply right away.',
          'Delays full target cash-flow generation slightly.',
        ],
        estimatedRiskShift: -15,
        estimatedUpsideShift: -4,
      },
      {
        id: 'alt-fin-3',
        title: 'Invest in High-ROI Income Skill / Business Capacity',
        strategyType: 'Earned-income lever',
        description:
          'Channel a modest fraction toward capabilities that lift annual earned income before locking capital into slow-yielding assets.',
        advantages: [
          'Raising primary income often compounds faster than modest capital yields.',
          'Keeps the majority of your principal safe and accessible.',
        ],
        disadvantages: [
          'Requires active personal effort rather than passive balance-sheet ownership.',
          'Returns vary widely based on execution and market demand.',
        ],
        estimatedRiskShift: -10,
        estimatedUpsideShift: 8,
      },
    ],
    milestones: [
      {
        title: 'Post-Deployment Liquidity Check',
        detail: 'Verify that untouched emergency reserves cover full living expenses plus dedicated asset contingencies.',
        watchpoint: 'Never count credit limits as a substitute for liquid cash.',
      },
      {
        title: 'First Full-Year Friction Audit',
        detail: 'Compare true net after-tax returns and hours spent against your initial spreadsheet forecast.',
        watchpoint: 'Include repairs, fees, taxes, and inflation honestly.',
      },
      {
        title: 'Mid-Horizon Rebalance',
        detail: 'Assess debt terms, concentration share, and whether excess cash flow should diversify elsewhere.',
        watchpoint: 'Avoid doubling down solely out of sunk-cost bias.',
      },
      {
        title: 'Goal Alignment Review',
        detail: 'Decide whether to hold for long-term compounding, scale up, or harvest liquidity for the next chapter.',
        watchpoint: 'Measure progress against life freedom, not just gross net worth.',
      },
    ],
  },
  'Personal Life': {
    baseRisk: 48,
    baseOpportunity: 75,
    baseUncertainty: 60,
    bestHeadlineLabel: 'Fulfillment lift',
    worstHeadlineLabel: 'Adjustment strain',
    likelyHeadlineLabel: 'Steady adaptation',
    bestUnit: (h) => (h === '6 months' ? 'Energizing reset' : h === '1 year' ? 'Thriving rhythm' : 'Deep alignment'),
    worstUnit: (h) => (h === '6 months' ? 'Homesick drift' : h === '1 year' ? 'Elevated friction' : 'Costly reversal'),
    likelyUnit: (h) => (h === '6 months' ? 'Transition settling' : h === '1 year' ? 'New normal formed' : 'Balanced renewal'),
    bestOutcomes: [
      'Your daily energy, focus, and sense of personal alignment improve noticeably within the first few months.',
      'New community connections take root organically, reducing stress and opening unexpected opportunities.',
      'Looking back, this deliberate shift marks a clear before-and-after turning point in quality of life.',
    ],
    bestOpportunities: [
      'Design healthier daily routines from a clean slate without inheriting old habits.',
      'Invest deliberately in relationships that mirror the chapter you are building next.',
      'Reclaim mental space previously consumed by chronic hesitation or compromise.',
    ],
    bestAdvantages: [
      'High alignment between everyday actions and core personal values.',
      'Fresh perspective breaks unhelpful routines that become invisible over time.',
      'Increased agency and self-trust from choosing proactively instead of drifting.',
    ],
    worstOutcomes: [
      'Initial novelty wears off faster than anticipated, revealing deeper habits that followed you into the new setting.',
      'Unexpected logistical costs and distance from close family increase loneliness during difficult stretches.',
      'Uncertainty lingers if backup expectations were not honestly discussed with everyone affected.',
    ],
    worstRisks: [
      'Treating an external change as an automatic cure for unresolved burnout or internal stress.',
      'Underestimating the slow effort required to rebuild deep local community.',
      'Making abrupt commitments that are expensive or emotionally draining to unwind.',
    ],
    worstChallenges: [
      'Navigating quiet months between leaving the familiar and feeling anchored in the new.',
      'Maintaining steady financial discipline during transitional setup.',
      'Managing external expectations from friends or family who prefer the status quo.',
    ],
    likelyOutcomes: [
      'A classic adjustment curve emerges: brief excitement, a realistic dip around months two to four, then grounded stability.',
      'Not every frustration disappears, yet the core trade-off you prioritized improves meaningfully over time.',
      'Clarity gained from taking thoughtful action outweighs the lingering anxiety of wondering what might have been.',
    ],
    likelyFactors: [
      'Concrete plan for building weekly social anchor points right from month one.',
      'Honest communication with partners, family, or dependents impacted by the shift.',
      'Realistic buffer for transitional setup expenses and emotional adjustment.',
    ],
    likelyAssumptions: [
      'You preserve baseline health routines (sleep, exercise, finances) throughout the move.',
      'Key relationships receive intentional scheduling even across changed routines.',
      'You revisit your core choice objectively after giving it a fair settling window.',
    ],
    riskFactors: ['Social isolation dip', 'Adjustment fatigue', 'Unwind friction'],
    opportunityFactors: ['Daily alignment', 'Habit renewal', 'Personal agency'],
    hiddenConsequences: [
      {
        title: 'Fresh Identity Permission',
        impact: 'Positive',
        horizon: '3–12 months',
        description:
          'New environments make it easier to adopt new habits without older social expectations gently pulling you back.',
      },
      {
        title: 'Temporary Friction With Roots',
        impact: 'Trade-off',
        horizon: '0–12 months',
        description:
          'Proximity changes alter the effortless frequency of casual catch-ups with older friends and family.',
      },
      {
        title: 'Quiet Relief From Indecision',
        impact: 'Positive',
        horizon: 'Immediate',
        description:
          'Resolving a lingering major decision frees remarkable cognitive bandwidth even before long-term results materialize.',
      },
    ],
    alternatives: [
      {
        id: 'alt-per-1',
        title: '30-to-90 Day Trial Immersion First',
        strategyType: 'Reversible experiment',
        description:
          'Test the new environment, cadence, or commitment on a temporary arrangement before severing existing anchors.',
        advantages: [
          'Replaces abstract imagination with lived weekday evidence.',
          'Keeps emotional and financial reversal cost very low.',
        ],
        disadvantages: [
          'Can delay the psychological commitment needed to fully invest in new roots.',
          'Dual logistics can briefly cost slightly more per month.',
        ],
        estimatedRiskShift: -23,
        estimatedUpsideShift: -4,
      },
      {
        id: 'alt-per-2',
        title: 'Phased Local Redesign Over 6 Months',
        strategyType: 'Internal reset',
        description:
          'Change routines, boundaries, and commitments inside your current setting first to isolate what truly needs a bigger leap.',
        advantages: [
          'Separates fixable routine friction from genuine structural incompatibility.',
          'Zero relocation or transition disruption.',
        ],
        disadvantages: [
          'May still leave you wanting the larger shift once incremental fixes plateau.',
          'Harder to break deeply ingrained environmental cues.',
        ],
        estimatedRiskShift: -18,
        estimatedUpsideShift: -11,
      },
      {
        id: 'alt-per-3',
        title: 'Pre-Commit With Scheduled Check-In Point',
        strategyType: 'Bounded horizon',
        description:
          'Commit wholeheartedly while agreeing with yourself and loved ones on an honest review milestone 12 months ahead.',
        advantages: [
          'Unlocks full emotional presence without feeling trapped forever.',
          'Reduces family anxiety through clear shared checkpoints.',
        ],
        disadvantages: [
          'Requires honest discipline not to evaluate too early during the normal dip.',
          'Minor hesitation can resurface as the review date nears.',
        ],
        estimatedRiskShift: -11,
        estimatedUpsideShift: 3,
      },
    ],
    milestones: [
      {
        title: 'Transition & Anchor Setup',
        detail: 'Establish stable daily basics—housing, finances, health habits—and at least one recurring weekly community anchor.',
        watchpoint: 'Guard against isolating yourself while waiting to feel settled.',
      },
      {
        title: 'The Realistic Dip Window',
        detail: 'Normalize temporary doubt as novelty fades and real-world logistics take center stage.',
        watchpoint: 'Avoid making permanent reversal choices during a tiring week.',
      },
      {
        title: 'Rhythm & Belonging Formation',
        detail: 'Observe whether friendships, routines, and personal satisfaction now carry organic momentum.',
        watchpoint: 'Audit whether core values are meaningfully better served than before.',
      },
      {
        title: 'Long-Term Deepening',
        detail: 'Decide where to double down and shed temporary backup plans that no longer serve your chapter.',
        watchpoint: 'Stay mindful of old stressors creeping back in new disguise.',
      },
    ],
  },
  Technology: {
    baseRisk: 58,
    baseOpportunity: 84,
    baseUncertainty: 66,
    bestHeadlineLabel: 'Architecture leverage',
    worstHeadlineLabel: 'Migration debt',
    likelyHeadlineLabel: 'Iterative adoption',
    bestUnit: (h) => (h === '6 months' ? 'Fast pilot win' : h === '1 year' ? 'Team velocity leap' : 'Platform advantage'),
    worstUnit: (h) => (h === '6 months' ? 'Integration stall' : h === '1 year' ? 'Unplanned rework' : 'Lock-in drag'),
    likelyUnit: (h) => (h === '6 months' ? 'Scoped rollout' : h === '1 year' ? 'Solid efficiency gain' : 'Modernized stack'),
    bestOutcomes: [
      'Adoption cuts operational toil dramatically, freeing engineering capacity for higher-impact product work.',
      'Modular design choices stay cleanly maintainable even as usage volume multiplies rapidly.',
      'Early mastery positions your team comfortably ahead of emerging industry standards.',
    ],
    bestOpportunities: [
      'Automate repetitive edge cases once core telemetry shows consistent reliability.',
      'Turn internal workflow improvements into durable product advantages for end users.',
      'Recruit stronger technical talent excited by modern, clean architecture.',
    ],
    bestAdvantages: [
      'High scalability ceiling and faster iteration velocity once initial setup settles.',
      'Reduced long-term maintenance drag compared to legacy workarounds.',
      'Stronger security, observability, and deployment confidence.',
    ],
    worstOutcomes: [
      'Hidden edge cases and legacy integrations stretch a planned rollout far past schedule while halting new feature delivery.',
      'Vendor pricing shifts or ecosystem churn force costly partial rewrites midway through the horizon.',
      'Complexity outpaces team familiarity, creating fragile single points of operational failure.',
    ],
    worstRisks: [
      'Big-bang cutovers that expose critical production workflows before rollback paths are tested.',
      'Chasing architectural novelty without clear business ROI tied to user outcomes.',
      'Insufficient documentation leaving maintenance dependent on one specialist.',
    ],
    worstChallenges: [
      'Maintaining reliability on existing systems while migrating key components in parallel.',
      'Aligning product timelines with honest infrastructure hardening needs.',
      'Upskilling team members smoothly without stalling shipping cadence.',
    ],
    likelyOutcomes: [
      'The core architecture delivers meaningful efficiency gains, though integration glue takes ~30% longer than initially scoped.',
      'Teams adopt a pragmatic hybrid phase during transition before retiring legacy bottlenecks cleanly.',
      'Net velocity improves solidly once onboarding documentation and automated checks stabilize.',
    ],
    likelyFactors: [
      'Strict scoping of the first production slice with measurable before/after baselines.',
      'Quality of rollback testing, observability, and team onboarding rituals.',
      'Vendor exit flexibility and long-term total cost of ownership.',
    ],
    likelyAssumptions: [
      'You preserve clear backward compatibility throughout transitional releases.',
      'Key stakeholders agree on a realistic temporary dip in feature output during setup.',
      'Ecosystem tooling remains actively supported across your selected horizon.',
    ],
    riskFactors: ['Integration drag', 'Ecosystem churn', 'Complexity creep'],
    opportunityFactors: ['Velocity lift', 'Scalability gain', 'Modern talent draw'],
    hiddenConsequences: [
      {
        title: 'Team Cognitive Load Shift',
        impact: 'Trade-off',
        horizon: '1–9 months',
        description:
          'Every new abstraction speeds up the experienced user while briefly raising onboarding friction for newer contributors.',
      },
      {
        title: 'Documentation & Culture Upgrade',
        impact: 'Positive',
        horizon: '6–18 months',
        description:
          'Structured architecture reviews often clean up long-neglected testing habits and ownership boundaries simultaneously.',
      },
      {
        title: 'Vendor Dependency Drift',
        impact: 'Caution',
        horizon: '1–3 years',
        description:
          'Convenient managed services accelerate day-one launches while quietly making future migration paths more expensive.',
      },
    ],
    alternatives: [
      {
        id: 'alt-tech-1',
        title: 'Strangler-Fig Incremental Migration',
        strategyType: 'Safe rollout',
        description:
          'Wrap one isolated, high-pain workflow in the new approach while leaving the core stable until metrics validate expansion.',
        advantages: [
          'Dramatically reduces catastrophic outage and schedule overrun risk.',
          'Proves real performance and maintainability gains before full commitment.',
        ],
        disadvantages: [
          'Briefly maintains two patterns simultaneously in production.',
          'Takes longer to retire legacy overhead entirely.',
        ],
        estimatedRiskShift: -23,
        estimatedUpsideShift: -5,
      },
      {
        id: 'alt-tech-2',
        title: 'Two-Week Spike Prototype With Hard Exit Criteria',
        strategyType: 'Evidence gate',
        description:
          'Time-box a realistic benchmark covering worst-case edge data and team ergonomics before greenlighting full adoption.',
        advantages: [
          'Exposes hidden integration traps quickly at minimal sunk cost.',
          'Grounds architectural debate in measured numbers instead of hype.',
        ],
        disadvantages: [
          'Adds two weeks upfront before visible rollout starts.',
          'Prototypes can still miss long-horizon operational scaling quirks.',
        ],
        estimatedRiskShift: -16,
        estimatedUpsideShift: 2,
      },
      {
        id: 'alt-tech-3',
        title: 'Optimize Existing Stack Before Replacing',
        strategyType: 'Low-churn baseline',
        description:
          'Profile bottlenecks, prune dead complexity, and automate tests on your current setup to test how much upside exists without rewriting.',
        advantages: [
          'Fastest payback with minimal team retraining overhead.',
          'Delivers cleaner foundations even if you migrate later.',
        ],
        disadvantages: [
          'Will not solve fundamental architectural ceiling limits.',
          'Can feel incremental if the legacy platform actively blocks growth.',
        ],
        estimatedRiskShift: -20,
        estimatedUpsideShift: -12,
      },
    ],
    milestones: [
      {
        title: 'Baseline & Pilot Slice',
        detail: 'Record current latency, cost, and error baselines and ship one bounded workflow slice to real traffic.',
        watchpoint: 'Do not migrate core paths without verified one-click rollback.',
      },
      {
        title: 'Team Ergonomics Check',
        detail: 'Confirm contributors can debug, deploy, and extend the new pattern without relying on one hero.',
        watchpoint: 'Watch onboarding friction and alert noise levels carefully.',
      },
      {
        title: 'Controlled Expansion',
        detail: 'Roll out across secondary domains once stability and net velocity gains stay consistent.',
        watchpoint: 'Monitor vendor usage pricing tiers against projected scale.',
      },
      {
        title: 'Legacy Sunset & Review',
        detail: 'Decommission redundant tooling cleanly so maintenance overhead actually shrinks.',
        watchpoint: 'Half-finished migrations quietly double long-term cost.',
      },
    ],
  },
};

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(val)));
}

function getHorizonLabels(horizon: TimeHorizon): string[] {
  switch (horizon) {
    case '6 months':
      return ['Month 1', 'Month 2', 'Month 4', 'Month 6'];
    case '1 year':
      return ['Month 2', 'Month 5', 'Month 8', 'Month 12'];
    case '3 years':
      return ['Month 6', 'Year 1', 'Year 2', 'Year 3'];
    case '5 years':
      return ['Year 1', 'Year 2', 'Year 3.5', 'Year 5'];
  }
}

function getHorizonMonths(horizon: TimeHorizon): number[] {
  switch (horizon) {
    case '6 months':
      return [1, 2, 4, 6];
    case '1 year':
      return [2, 5, 8, 12];
    case '3 years':
      return [6, 12, 24, 36];
    case '5 years':
      return [12, 24, 42, 60];
  }
}

function extractKeywordPhrase(text: string, fallback: string): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return fallback;
  const words = cleaned.split(' ').slice(0, 7).join(' ');
  return cleaned.split(' ').length > 7 ? `${words}…` : words;
}

function computeModifiersDelta(
  input: DecisionInput,
  modifiers: ButterflyModifiers,
): {
  riskDelta: number;
  opportunityDelta: number;
  uncertaintyDelta: number;
} {
  // Timing: negative (earlier) increases risk & uncertainty slightly, slight upside edge. Positive (delayed/staged) reduces risk.
  const timingRisk = -modifiers.timingShift * 4.5;
  const timingOpp = modifiers.timingShift < 0 ? Math.abs(modifiers.timingShift) * 2.5 : -modifiers.timingShift * 1.5;
  const timingUnc = modifiers.timingShift < 0 ? Math.abs(modifiers.timingShift) * 3 : -modifiers.timingShift * 3;

  // Preparation buffer centered at 55
  const prepOffset = modifiers.preparationBuffer - 55;
  const prepRisk = -prepOffset * 0.34;
  const prepOpp = prepOffset * 0.14;
  const prepUnc = -prepOffset * 0.22;

  // Support network centered at 50
  const supportOffset = modifiers.supportNetwork - 50;
  const supportRisk = -supportOffset * 0.22;
  const supportOpp = supportOffset * 0.24;
  const supportUnc = -supportOffset * 0.15;

  // Market volatility centered at 45
  const volOffset = modifiers.marketVolatility - 45;
  const volRisk = volOffset * 0.35;
  const volOpp = volOffset * 0.06; // slightly more volatility opens asymmetric tails
  const volUnc = volOffset * 0.38;

  // Small deterministic text tweak signal
  let customRisk = 0;
  let customOpp = 0;
  const tweak = modifiers.customTweak.toLowerCase();
  if (tweak) {
    if (/(save|saving|buffer|runway|mentor|advisor|pilot|part-time|delay|test|gradual|hedge)/.test(tweak)) {
      customRisk -= 5;
      customOpp += 3;
    }
    if (/(downturn|recession|cut|loan|debt|burn|quit|rush|competitor|freeze|immediate)/.test(tweak)) {
      customRisk += 6;
      customOpp -= 2;
    }
    if (/(partner|co-founder|customer|revenue|contract|grant|scholarship|sponsor)/.test(tweak)) {
      customRisk -= 3;
      customOpp += 6;
    }
  }

  // Risk tolerance adjustment
  const toleranceRiskMod = input.riskTolerance === 'High' ? 6 : input.riskTolerance === 'Low' ? -6 : 0;
  const toleranceOppMod = input.riskTolerance === 'High' ? 5 : input.riskTolerance === 'Low' ? -5 : 0;

  return {
    riskDelta: timingRisk + prepRisk + supportRisk + volRisk + customRisk + toleranceRiskMod,
    opportunityDelta: timingOpp + prepOpp + supportOpp + volOpp + customOpp + toleranceOppMod,
    uncertaintyDelta: timingUnc + prepUnc + supportUnc + volUnc,
  };
}

function getRiskLevelLabel(score: number): RiskProfile['riskLevelLabel'] {
  if (score < 35) return 'Contained';
  if (score < 58) return 'Balanced';
  if (score < 76) return 'Elevated';
  return 'High Exposure';
}

function getOpportunityLabel(score: number): RiskProfile['opportunityLevelLabel'] {
  if (score < 45) return 'Incremental';
  if (score < 68) return 'Strong';
  if (score < 84) return 'Breakout';
  return 'Transformative';
}

function getUncertaintyLabel(score: number): RiskProfile['uncertaintyLabel'] {
  if (score < 35) return 'Low';
  if (score < 58) return 'Moderate';
  if (score < 75) return 'Elevated';
  return 'High';
}

function buildRecommendation(
  input: DecisionInput,
  riskScore: number,
  opportunityScore: number,
  uncertaintyScore: number,
  modifiers: ButterflyModifiers,
): Recommendation {
  const gap = opportunityScore - riskScore;
  let stance: Recommendation['stance'] = 'Proceed with Safeguards';
  if (gap >= 22 && riskScore <= 58) stance = 'Strong Strategic Move';
  else if (riskScore >= 72 && input.riskTolerance !== 'High') stance = 'Test Before Committing';
  else if (riskScore >= 76 && opportunityScore < 68) stance = 'Defer & Strengthen Base';
  else if (uncertaintyScore >= 70) stance = 'Test Before Committing';

  const shortTitle = extractKeywordPhrase(input.title, 'this decision');
  const goalPhrase = extractKeywordPhrase(input.expectedGoal, 'your stated goal');

  const summaryMap: Record<Recommendation['stance'], string> = {
    'Strong Strategic Move': `Under current assumptions, "${shortTitle}" shows a favorable upside-to-risk ratio relative to your ${input.timeHorizon} horizon. Moving deliberately while locking in early feedback loops maximizes your odds of reaching ${goalPhrase}.`,
    'Proceed with Safeguards': `"${shortTitle}" offers meaningful upside, yet carries real execution exposure. Pair forward movement with clear downside guardrails—especially around reserves, feedback gates, and review milestones.`,
    'Test Before Committing': `High uncertainty and elevated risk suggest avoiding an irreversible leap right away. Design a reversible 60–90 day experiment that validates your riskiest assumption before going all-in.`,
    'Defer & Strengthen Base': `Current risk exposure outweighs near-term upside given your ${input.riskTolerance.toLowerCase()} risk tolerance. Strengthening your financial buffer, skills, or external support first substantially improves the odds.`,
  };

  const reasoning = [
    `Opportunity score (${opportunityScore}/100) vs. risk score (${riskScore}/100) creates a net balance of ${opportunityScore - riskScore >= 0 ? '+' : ''}${opportunityScore - riskScore} points over a ${input.timeHorizon} horizon.`,
    `Your stated ${input.riskTolerance.toLowerCase()} risk tolerance ${
      input.riskTolerance === 'Low' && riskScore > 58
        ? 'conflicts slightly with the decision’s exposure level, favoring staged milestones.'
        : input.riskTolerance === 'High'
        ? 'gives room to absorb short-term volatility in exchange for asymmetric long-term learning.'
        : 'aligns well with balanced commitment backed by pre-defined fallback triggers.'
    }`,
    modifiers.customTweak.trim()
      ? `Butterfly adjustment factored in: "${modifiers.customTweak.trim()}" shifted your trajectory and risk cushion directly.`
      : `Adjusting preparation buffer (${modifiers.preparationBuffer}%) or support network (${modifiers.supportNetwork}%) inside Butterfly Effect can materially lower downside exposure.`,
  ];

  const keyUncertainties = [
    `External timing and broader ${input.category.toLowerCase()} environment shifts cannot be predicted reliably over ${input.timeHorizon}.`,
    'Actual execution friction—energy, hidden costs, and stakeholder alignment—often diverges from upfront planning models.',
    'These outputs are structured scenario estimates designed to sharpen thinking, not guaranteed forecasts.',
  ];

  const immediateNextStep =
    stance === 'Test Before Committing'
      ? 'Write down the single assumption that would break this decision if false, and run a 30-day low-cost test against it this week.'
      : stance === 'Defer & Strengthen Base'
      ? 'Set a concrete 90-day readiness target (runway, pilot milestone, or mentor introduction) and re-simulate once achieved.'
      : 'Define one measurable checkpoint 90 days out with explicit “continue / adjust / pause” criteria before making irreversible commitments.';

  return {
    stance,
    summary: summaryMap[stance],
    reasoning,
    keyUncertainties,
    immediateNextStep,
  };
}

export function generateSimulationSync(
  input: DecisionInput,
  modifiers: ButterflyModifiers = DEFAULT_BUTTERFLY_MODIFIERS,
  existingId?: string,
  previousResult?: SimulationResult,
): SimulationResult {
  const blueprint = CATEGORY_BLUEPRINTS[input.category];
  const horizonBoost =
    input.timeHorizon === '6 months' ? -6 : input.timeHorizon === '1 year' ? 0 : input.timeHorizon === '3 years' ? 6 : 10;
  const { riskDelta, opportunityDelta, uncertaintyDelta } = computeModifiersDelta(input, modifiers);

  const riskScore = clamp(blueprint.baseRisk + riskDelta - (horizonBoost > 6 ? 3 : 0), 18, 95);
  const opportunityScore = clamp(blueprint.baseOpportunity + opportunityDelta + horizonBoost * 0.55, 25, 96);
  const uncertaintyScore = clamp(
    blueprint.baseUncertainty + uncertaintyDelta + (input.timeHorizon === '5 years' ? 10 : input.timeHorizon === '6 months' ? -8 : 0),
    20,
    94,
  );

  // Scenario probability weights shifting smoothly with preparation, network & volatility
  const bestProb = clamp(22 + (opportunityScore - 65) * 0.35 + (modifiers.supportNetwork - 50) * 0.12 - (modifiers.marketVolatility - 45) * 0.1, 14, 38);
  const worstProb = clamp(22 + (riskScore - 55) * 0.38 + (modifiers.marketVolatility - 45) * 0.16 - (modifiers.preparationBuffer - 55) * 0.16, 12, 42);
  const likelyProb = Math.max(30, 100 - bestProb - worstProb);

  // Build trajectory points (0 to 100 outcome index)
  const labels = getHorizonLabels(input.timeHorizon);
  const months = getHorizonMonths(input.timeHorizon);
  const baseStart = 50;
  const bestTargets = [
    baseStart + 8 + (opportunityScore - 60) * 0.15,
    baseStart + 18 + (opportunityScore - 60) * 0.25,
    baseStart + 30 + (opportunityScore - 60) * 0.3,
    clamp(baseStart + 38 + (opportunityScore - 60) * 0.38, 76, 98),
  ];
  const likelyTargets = [
    baseStart + (modifiers.timingShift < 0 ? -3 : 2),
    baseStart + 5 + (opportunityScore - riskScore) * 0.14,
    baseStart + 13 + (opportunityScore - riskScore) * 0.24,
    clamp(baseStart + 20 + (opportunityScore - riskScore) * 0.32, 48, 86),
  ];
  const worstTargets = [
    baseStart - 8 - (riskScore - 50) * 0.14,
    baseStart - 16 - (riskScore - 50) * 0.22,
    baseStart - 19 - (riskScore - 50) * 0.24,
    clamp(baseStart - 14 - (riskScore - 50) * 0.25 + (modifiers.preparationBuffer - 55) * 0.18, 12, 48),
  ];

  const timeline: TimelinePoint[] = labels.map((period, i) => ({
    period,
    monthIndex: months[i],
    bestCase: clamp(bestTargets[i], 50, 98),
    mostLikely: clamp(likelyTargets[i], 32, 88),
    worstCase: clamp(worstTargets[i], 10, 52),
    milestoneTitle: blueprint.milestones[i].title,
    milestoneDetail: blueprint.milestones[i].detail,
    watchpoint: blueprint.milestones[i].watchpoint,
  }));

  // Risk & opportunity breakdown bars
  const breakdown: RiskProfile['breakdown'] = [
    {
      factor: blueprint.riskFactors[0],
      score: clamp(riskScore + (modifiers.preparationBuffer < 45 ? 10 : -4), 15, 96),
      category: 'risk',
    },
    {
      factor: blueprint.riskFactors[1],
      score: clamp(riskScore + (modifiers.marketVolatility - 45) * 0.3, 15, 96),
      category: 'risk',
    },
    {
      factor: blueprint.riskFactors[2],
      score: clamp(uncertaintyScore - 4 + (modifiers.timingShift < 0 ? 7 : -3), 15, 95),
      category: 'risk',
    },
    {
      factor: blueprint.opportunityFactors[0],
      score: clamp(opportunityScore + (input.riskTolerance === 'High' ? 5 : -2), 20, 98),
      category: 'opportunity',
    },
    {
      factor: blueprint.opportunityFactors[1],
      score: clamp(opportunityScore - 3 + (horizonBoost > 0 ? 5 : -2), 20, 97),
      category: 'opportunity',
    },
    {
      factor: blueprint.opportunityFactors[2],
      score: clamp(opportunityScore - 6 + (modifiers.supportNetwork - 50) * 0.32, 20, 98),
      category: 'opportunity',
    },
  ];

  const shortGoal = extractKeywordPhrase(input.expectedGoal, 'your target outcome');
  const tweakNote = modifiers.customTweak.trim()
    ? ` With the adjusted assumption (“${modifiers.customTweak.trim()}”), exposure and trajectory curves shifted accordingly.`
    : '';

  let butterflyDeltaNote: string | undefined;
  if (previousResult) {
    const rDiff = riskScore - previousResult.riskProfile.riskScore;
    const oDiff = opportunityScore - previousResult.riskProfile.opportunityScore;
    const uDiff = uncertaintyScore - previousResult.riskProfile.uncertaintyScore;
    const fmt = (n: number) => `${n >= 0 ? '+' : ''}${n}`;
    butterflyDeltaNote = `Compared with previous run: Risk ${fmt(rDiff)} pts, Opportunity ${fmt(oDiff)} pts, Uncertainty ${fmt(uDiff)} pts.`;
  }

  const timestamp = new Date().toISOString();
  const id = existingId || `sim-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  return {
    id,
    createdAt: timestamp,
    input,
    modifiers,
    dataSource: 'structured-simulation-model',
    disclaimer:
      'These scenarios are AI-style simulated possibilities generated by a structured local prototype model — not real-time predictions or financial, legal, or career guarantees.',
    scenarios: {
      best: {
        id: 'best',
        title: 'Best-Case Future',
        summary: `Favorable alignment unlocks ${shortGoal} ahead of your ${input.timeHorizon} plan.${tweakNote}`,
        probabilityWeight: bestProb,
        headlineMetricLabel: blueprint.bestHeadlineLabel,
        headlineMetricValue: blueprint.bestUnit(input.timeHorizon),
        outcomes: blueprint.bestOutcomes,
        keyDrivers: blueprint.bestOpportunities,
        secondaryPoints: blueprint.bestAdvantages,
      },
      mostLikely: {
        id: 'most-likely',
        title: 'Most-Likely Future',
        summary: `A balanced trajectory featuring early friction, steady course correction, and practical gains over ${input.timeHorizon}.${tweakNote}`,
        probabilityWeight: likelyProb,
        headlineMetricLabel: blueprint.likelyHeadlineLabel,
        headlineMetricValue: blueprint.likelyUnit(input.timeHorizon),
        outcomes: blueprint.likelyOutcomes,
        keyDrivers: blueprint.likelyFactors,
        secondaryPoints: blueprint.likelyAssumptions,
      },
      worst: {
        id: 'worst',
        title: 'Worst-Case Future',
        summary: `Compounding headwinds test your reserves and delay ${shortGoal}, requiring a reset or pivot.${tweakNote}`,
        probabilityWeight: worstProb,
        headlineMetricLabel: blueprint.worstHeadlineLabel,
        headlineMetricValue: blueprint.worstUnit(input.timeHorizon),
        outcomes: blueprint.worstOutcomes,
        keyDrivers: blueprint.worstRisks,
        secondaryPoints: blueprint.worstChallenges,
      },
    },
    riskProfile: {
      riskScore,
      opportunityScore,
      uncertaintyScore,
      uncertaintyLabel: getUncertaintyLabel(uncertaintyScore),
      riskLevelLabel: getRiskLevelLabel(riskScore),
      opportunityLevelLabel: getOpportunityLabel(opportunityScore),
      breakdown,
    },
    timeline,
    hiddenConsequences: blueprint.hiddenConsequences,
    alternatives: blueprint.alternatives,
    recommendation: buildRecommendation(input, riskScore, opportunityScore, uncertaintyScore, modifiers),
    butterflyDeltaNote,
  };
}

/**
 * Async public simulation API.
 * Designed to swap cleanly with a live server endpoint later.
 */
export async function runDecisionSimulation(
  input: DecisionInput,
  modifiers: ButterflyModifiers = DEFAULT_BUTTERFLY_MODIFIERS,
  options?: { existingId?: string; previousResult?: SimulationResult; delayMs?: number },
): Promise<SimulationResult> {
  const delay = options?.delayMs ?? 1250;
  await new Promise((resolve) => window.setTimeout(resolve, delay));
  return generateSimulationSync(input, modifiers, options?.existingId, options?.previousResult);
}
