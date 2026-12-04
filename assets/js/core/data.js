export const SITE_META = {
  brand: 'Arithmo-Edge',
  hubTitle: 'Arithmo-Edge: 20-ELO Rating Telemetry Hub',
  poweredBy: 'Olympiad Edge',
  canonicalBase: 'https://rayaantasnim.github.io/Rating-Telemetry/',
  sourceRepo: 'https://github.com/rayaantasnim/Rating-Telemetry',
  founders: [
    { name: 'Rayaan Tasnim', handle: '@rayaantasnim', role: 'Co-Founder & Core System Architect' },
    { name: 'Jalees Habib', handle: '@jaleeshabib', role: 'Co-Founder & Chief Mathematical Architect' },
  ],
  sisterPortals: [
    {
      name: 'Contest-Portal',
      url: 'https://rayaantasnim.github.io/Contest-Portal/',
      role: 'Live Arena Matchmaking & Timed Olympiad Rounds',
    },
    {
      name: 'Arithmo-Version',
      url: 'https://rayaantasnim.github.io/Arithmo-Version/',
      role: 'Release Telemetry, SDK Versioning & Changelog Ledger',
    },
  ],
};

export const ROUTES = [
  { id: 'home', label: '01. Home', path: '', fullTitle: '01. Home — Master 20-ELO Telemetry Hub' },
  { id: 'core-arenas', label: '02. Core 15 Arena ELOs', path: 'core-arenas/', fullTitle: '02. Core 15 Arena ELOs (General, Expert & Averages)' },
  { id: 'all-rounder', label: '03. All-Rounder & World Cup', path: 'all-rounder/', fullTitle: '03. All-Rounder Composite & Top 128 World Cup' },
  { id: 'championship-elo', label: '04. Championship & 500-Seed', path: 'championship-elo/', fullTitle: '04. Championship ELO & 500-Seed Calibration' },
  { id: 'academy-elo', label: '05. 20th Academy ELO', path: 'academy-elo/', fullTitle: '05. 20th Academy ELO (Dual-Layer Group & Member)' },
  { id: 'merit-elo', label: '06. Contribution, HQ & Anti-Farm', path: 'merit-elo/', fullTitle: '06. Contribution Wallet, HQ Ladder & Anti-Farm Shield' },
];

export const CORE_FIVE_DOMAINS = [
  {
    key: 'number-theory',
    num: '01',
    name: 'Number Theory',
    topics: 'Primes, Modular Arithmetic, p-adic Valuations, Diophantine Equations',
    generalCode: 'TRK-01',
    expertCode: 'TRK-06',
    arenaCode: 'TRK-11',
    generalTrackNum: '#01',
    expertTrackNum: '#06',
    arenaTrackNum: '#11',
  },
  {
    key: 'algebra',
    num: '02',
    name: 'Algebra',
    topics: 'Inequalities, Polynomials, Functional Equations',
    generalCode: 'TRK-02',
    expertCode: 'TRK-07',
    arenaCode: 'TRK-12',
    generalTrackNum: '#02',
    expertTrackNum: '#07',
    arenaTrackNum: '#12',
  },
  {
    key: 'geometry',
    num: '03',
    name: 'Geometry',
    topics: 'Synthetic, Projective, and Inversive Euclidean Geometry',
    generalCode: 'TRK-03',
    expertCode: 'TRK-08',
    arenaCode: 'TRK-13',
    generalTrackNum: '#03',
    expertTrackNum: '#08',
    arenaTrackNum: '#13',
  },
  {
    key: 'combinatorics',
    num: '04',
    name: 'Combinatorics & Permutation',
    topics: 'Graph Theory, Invariants, Monovariants, Game Theory',
    generalCode: 'TRK-04',
    expertCode: 'TRK-09',
    arenaCode: 'TRK-14',
    generalTrackNum: '#04',
    expertTrackNum: '#09',
    arenaTrackNum: '#14',
  },
  {
    key: 'mixed',
    num: '05',
    name: 'Mixed Mathematical Olympiad',
    topics: 'Full IMO & Putnam championship simulation',
    generalCode: 'TRK-05',
    expertCode: 'TRK-10',
    arenaCode: 'TRK-15',
    generalTrackNum: '#05',
    expertTrackNum: '#10',
    arenaTrackNum: '#15',
  },
];

export const SEGMENT_RATING_CAPS = [
  { name: 'Initiate', min: 0, max: 1199, capLabel: 'Up to 1199', nextSegment: 'Contender', nextThreshold: 1200 },
  { name: 'Contender', min: 1200, max: 1799, capLabel: 'Up to 1799', nextSegment: 'Advanced', nextThreshold: 1800 },
  { name: 'Advanced', min: 1800, max: 2399, capLabel: 'Up to 2399', nextSegment: 'Finalist', nextThreshold: 2400 },
  { name: 'Finalist', min: 2400, max: Infinity, capLabel: '2400+ Unlimited', nextSegment: null, nextThreshold: null },
];

export const GENERAL_DIVISIONS = SEGMENT_RATING_CAPS;
export const EXPERT_DIVISIONS = SEGMENT_RATING_CAPS;

export function resolveDivision(elo, divisions = SEGMENT_RATING_CAPS) {
  const val = Number(elo);
  return divisions.find((d) => val >= d.min && val <= d.max) || divisions[0];
}

export const TWENTY_ELO_TRACKS = [
  { id: 1, code: 'TRK-01', category: 'General Arena', name: 'Number Theory General ELO', domain: '#01 Number Theory', startSeed: 200, formula: 'Weekly General, Ranked Duels (1–120m, 2–10p), Direct Rival & Shadow Bot · T+30m–3h', route: 'core-arenas/' },
  { id: 2, code: 'TRK-02', category: 'General Arena', name: 'Algebra General ELO', domain: '#02 Algebra', startSeed: 200, formula: 'Weekly General, Ranked Duels (1–120m, 2–10p), Direct Rival & Shadow Bot · T+30m–3h', route: 'core-arenas/' },
  { id: 3, code: 'TRK-03', category: 'General Arena', name: 'Geometry General ELO', domain: '#03 Geometry', startSeed: 200, formula: 'Weekly General, Ranked Duels (1–120m, 2–10p), Direct Rival & Shadow Bot · T+30m–3h', route: 'core-arenas/' },
  { id: 4, code: 'TRK-04', category: 'General Arena', name: 'Combinatorics & Permutation General ELO', domain: '#04 Combinatorics & Permutation', startSeed: 200, formula: 'Weekly General, Ranked Duels (1–120m, 2–10p), Direct Rival & Shadow Bot · T+30m–3h', route: 'core-arenas/' },
  { id: 5, code: 'TRK-05', category: 'General Arena', name: 'Mixed Mathematical Olympiad General ELO', domain: '#05 Mixed Mathematical Olympiad', startSeed: 200, formula: 'Weekly General, Ranked Duels (1–120m, 2–10p), Mixed Expectation · T+30m–3h', route: 'core-arenas/' },

  { id: 6, code: 'TRK-06', category: 'Expert Arena', name: 'Number Theory Expert ELO', domain: '#01 Number Theory', startSeed: 0, formula: 'Weekly Expert (0–7 rubric, 2–5 decay, Find the Flaw) · T+12h settlement', route: 'core-arenas/' },
  { id: 7, code: 'TRK-07', category: 'Expert Arena', name: 'Algebra Expert ELO', domain: '#02 Algebra', startSeed: 0, formula: 'Weekly Expert (0–7 rubric, 2–5 decay, Find the Flaw) · T+12h settlement', route: 'core-arenas/' },
  { id: 8, code: 'TRK-08', category: 'Expert Arena', name: 'Geometry Expert ELO', domain: '#03 Geometry', startSeed: 0, formula: 'Weekly Expert (0–7 rubric, 2–5 decay, Find the Flaw) · T+12h settlement', route: 'core-arenas/' },
  { id: 9, code: 'TRK-09', category: 'Expert Arena', name: 'Combinatorics & Permutation Expert ELO', domain: '#04 Combinatorics & Permutation', startSeed: 0, formula: 'Weekly Expert (0–7 rubric, 2–5 decay, Find the Flaw) · T+12h settlement', route: 'core-arenas/' },
  { id: 10, code: 'TRK-10', category: 'Expert Arena', name: 'Mixed Mathematical Olympiad Expert ELO', domain: '#05 Mixed Mathematical Olympiad', startSeed: 0, formula: 'Weekly Expert (0–7 rubric, 2–5 decay, Mixed Expectation) · T+12h', route: 'core-arenas/' },

  { id: 11, code: 'TRK-11', category: 'Arena Average', name: 'Number Theory Arena ELO', domain: '#01 Number Theory', startSeed: 100, formula: 'Arena ELO = (General ELO + Expert ELO) / 2 · Initial: (200 + 0) / 2 = 100', route: 'core-arenas/' },
  { id: 12, code: 'TRK-12', category: 'Arena Average', name: 'Algebra Arena ELO', domain: '#02 Algebra', startSeed: 100, formula: 'Arena ELO = (General ELO + Expert ELO) / 2 · Initial: (200 + 0) / 2 = 100', route: 'core-arenas/' },
  { id: 13, code: 'TRK-13', category: 'Arena Average', name: 'Geometry Arena ELO', domain: '#03 Geometry', startSeed: 100, formula: 'Arena ELO = (General ELO + Expert ELO) / 2 · Initial: (200 + 0) / 2 = 100', route: 'core-arenas/' },
  { id: 14, code: 'TRK-14', category: 'Arena Average', name: 'Combinatorics & Permutation Arena ELO', domain: '#04 Combinatorics & Permutation', startSeed: 100, formula: 'Arena ELO = (General ELO + Expert ELO) / 2 · Initial: (200 + 0) / 2 = 100', route: 'core-arenas/' },
  { id: 15, code: 'TRK-15', category: 'Arena Average', name: 'Mixed Mathematical Olympiad Arena ELO', domain: '#05 Mixed Mathematical Olympiad', startSeed: 100, formula: 'Arena ELO = (General ELO + Expert ELO) / 2 · Initial: (200 + 0) / 2 = 100', route: 'core-arenas/' },

  { id: 16, code: 'TRK-16', category: 'Composite Macro', name: 'Overall All-Rounder ELO', domain: 'Global Standing', startSeed: 500, formula: 'Σ (i=1 to 5) [Arena ELO_i] + (0.35 × Championship ELO) + (0.50 × Member Academy ELO)', route: 'all-rounder/' },
  { id: 17, code: 'TRK-17', category: 'Championship', name: 'Championship ELO', domain: 'Contests #1–#6', startSeed: 0, formula: 'Frontend starts at 0 · Calibrated across 6 championships vs invisible 500 seed (35% All-Rounder weight)', route: 'championship-elo/' },
  { id: 18, code: 'TRK-18', category: 'Ecosystem Merit', name: 'Contribution ELO', domain: 'Problem Authorship', startSeed: 0, formula: 'Wallet Milestones: +50 (Approved), +100 (Verified), +250 (Featured), +500 (Grand)', route: 'merit-elo/' },
  { id: 19, code: 'TRK-19', category: 'Ecosystem Merit', name: 'HQ (High Quality) ELO', domain: 'Editorial Rigor', startSeed: 100, formula: '5-Tier Merit Ladder starting at 100 based on editorial & proof polish', route: 'merit-elo/' },
  { id: 20, code: 'TRK-20', category: 'Academy Dual-Layer', name: 'Academy ELO (Group + Member)', domain: 'Institutional & Member', startSeed: 0, formula: 'Dual-Layer: Group Academy ELO + Member Academy ELO (50% All-Rounder + 10% Contribution)', route: 'academy-elo/' },
];

export const DYNAMIC_EXPECTATION_MODELS = [
  {
    scope: 'Subject Arenas (#01–#04)',
    domains: 'Algebra, Combinatorics, Geometry, Number Theory',
    inputs: 'Arena ELO (50%) + Overall All-Rounder Normalized (30%) + Last 6 Form (20%)',
    formula: 'R_eff = 0.50 * Arena_ELO + 0.30 * (AllRounder / 5) + 0.20 * Last6_Form',
    rationale: 'Anchors domain strength while preventing sandbagging in a single neglected sub-track.',
  },
  {
    scope: 'Mixed Arena (#05)',
    domains: 'Cross-Discipline Olympiad Rounds',
    inputs: 'Overall All-Rounder Normalized (45%) + Championship ELO (35%) + Last 6 Form (20%)',
    formula: 'R_eff = 0.45 * (AllRounder / 5) + 0.35 * Championship_ELO + 0.20 * Last6_Form',
    rationale: 'Reflects cross-topic synthesis and tournament pressure performance under Championship seeding.',
  },
];

export const SHADOW_BOTS = [
  { id: 1, handle: '@bot_euclid_anchor', archetype: 'Euclidean Baseline', targetElo: 450, domain: 'Geometry', volatility: 0.04, purpose: 'Lower-band geometry calibration (T01–T03)' },
  { id: 2, handle: '@bot_gauss_mod', archetype: 'Modular Arithmetic', targetElo: 750, domain: 'Number Theory', volatility: 0.05, purpose: 'Congruence & Fermat Little Theorem sparring' },
  { id: 3, handle: '@bot_pigeon_sweep', archetype: 'Counting & Bijection', targetElo: 1020, domain: 'Combinatorics', volatility: 0.06, purpose: 'Mid-tier Pigeonhole & recurrence probing' },
  { id: 4, handle: '@bot_vieta_root', archetype: 'Polynomial Systems', targetElo: 1240, domain: 'Algebra', volatility: 0.05, purpose: 'Symmetric polynomial & Vieta jumping verification' },
  { id: 5, handle: '@bot_amgm_bound', archetype: 'Inequality Engine', targetElo: 1480, domain: 'Algebra', volatility: 0.06, purpose: '1500 Forge threshold gatekeeper bot' },
  { id: 6, handle: '@bot_inversion_arc', archetype: 'Projective Geometry', targetElo: 1680, domain: 'Geometry', volatility: 0.07, purpose: 'Radical axis & inversion consistency check' },
  { id: 7, handle: '@bot_generating_fn', archetype: 'Generating Functions', targetElo: 1920, domain: 'Combinatorics', volatility: 0.06, purpose: 'High-order enumeration & graph coloring stress test' },
  { id: 8, handle: '@bot_lte_prime', archetype: 'P-Adic Valuation', targetElo: 2150, domain: 'Number Theory', volatility: 0.05, purpose: 'Lifting The Exponent & Diophantine calibration' },
  { id: 9, handle: '@bot_mixed_seed500', archetype: '500-Seed Qualifier', targetElo: 2380, domain: 'Mixed Arena', volatility: 0.08, purpose: 'Simulates Contest #1–#3 Championship seeding curve' },
  { id: 10, handle: '@bot_academy_cohort', archetype: 'Academy Dual-Sync', targetElo: 2560, domain: 'Mixed Arena', volatility: 0.05, purpose: 'Validates Group + Member Academy ELO parity' },
  { id: 11, handle: '@bot_sympy_auditor', archetype: 'Proof Flaw Sentinel', targetElo: 2790, domain: 'Algebra', volatility: 0.03, purpose: 'Post-contest SymPy edge-case stress testing' },
  { id: 12, handle: '@bot_laureate_apex', archetype: 'Olympiad Laureate', targetElo: 3080, domain: 'Mixed Arena', volatility: 0.04, purpose: 'Top 128 World Cup ceiling calibration anchor' },
];

export const CONTRIBUTION_MILESTONES = [
  { tier: 'Milestone 1', label: 'Approved Submission', delta: '+50', requirement: '1 verified original problem passes QPRT-4 & duplication check' },
  { tier: 'Milestone 2', label: 'Verified Editorial', delta: '+100', requirement: 'SymPy-checked multi-lemma solution published with test cases' },
  { tier: 'Milestone 3', label: 'Featured Contest Problem', delta: '+250', requirement: 'Selected for official Sunday Arena or BdMO warm-up slate' },
  { tier: 'Milestone 4', label: 'Grand Olympiad Selection', delta: '+500', requirement: 'Anchored as Championship #1–#6 benchmark with zero errata' },
];

export const HQ_MERIT_LADDER = [
  { tier: 1, title: 'Tier 1 · Standard Baseline', range: '100 – 249 HQ', multiplier: '1.00x', criteria: 'Clean LaTeX formatting and complete step-by-step proof.' },
  { tier: 2, title: 'Tier 2 · Rigorous Proof', range: '250 – 449 HQ', multiplier: '1.15x', criteria: 'Explicit boundary lemmas and zero logical jumps.' },
  { tier: 3, title: 'Tier 3 · Editorial Grade', range: '450 – 699 HQ', multiplier: '1.30x', criteria: 'Alternative proofs provided + SymPy verification parity.' },
  { tier: 4, title: 'Tier 4 · Olympiad Benchmark', range: '700 – 949 HQ', multiplier: '1.50x', criteria: 'Zero flaw audit findings across 25+ peer submissions.' },
  { tier: 5, title: 'Tier 5 · Laureate Standard', range: '950+ HQ', multiplier: '1.75x', criteria: 'Canonical reference standard endorsed by Olympiad Edge.' },
];

export const CHAMPIONSHIP_CALIBRATION_CURVE = [
  { step: 0, label: 'Pre-Round', displayElo: 0, backendSeed: 500, phase: 'Initial public state', note: 'Public profile displays 0 while backend holds invisible 500 System Expectation Seed.' },
  { step: 1, label: 'Contest #1', displayElo: 118, backendSeed: 500, phase: 'Calibration Round 1 of 6', note: 'First flagship championship settled against invisible 500 seed.' },
  { step: 2, label: 'Contest #2', displayElo: 245, backendSeed: 500, phase: 'Calibration Round 2 of 6', note: 'Consistent performance ramps visible Championship ELO without artificial spikes.' },
  { step: 3, label: 'Contest #3', displayElo: 362, backendSeed: 500, phase: 'Calibration Round 3 of 6', note: 'Mid-window convergence toward the invisible 500 System Expectation Seed.' },
  { step: 4, label: 'Contest #4', displayElo: 448, backendSeed: 500, phase: 'Calibration Round 4 of 6', note: 'Approaching full backend expectation parity.' },
  { step: 5, label: 'Contest #5', displayElo: 510, backendSeed: 500, phase: 'Interpolated Transition Step', note: 'Interpolated transition step toward full 500-seed calibration.' },
  { step: 6, label: 'Contest #6', displayElo: 564, backendSeed: 500, phase: 'Fully Calibrated', note: 'Fully Calibrated against the 500-seed after 6 championships.' },
];

export function computeArenaAverage(generalElo, expertElo) {
  return Number((0.5 * Number(generalElo) + 0.5 * Number(expertElo)).toFixed(1));
}

export function computeAllRounderComposite({
  arenaAverages,
  championshipElo,
  memberAcademyElo,
  cleanMatches = 6,
}) {
  const arenaSum = arenaAverages.reduce((acc, v) => acc + Number(v), 0);
  const champContrib = 0.35 * Number(championshipElo);
  const academyContrib = 0.5 * Number(memberAcademyElo);
  const total = arenaSum + champContrib + academyContrib;
  const eloMet = total >= 1500;
  const cleanMet = Number(cleanMatches) >= 6;
  return {
    arenaSum: Number(arenaSum.toFixed(1)),
    champContrib: Number(champContrib.toFixed(1)),
    academyContrib: Number(academyContrib.toFixed(1)),
    overallAllRounder: Number(total.toFixed(1)),
    forgeEloMet: eloMet,
    forgeCleanMet: cleanMet,
    forgeEligible: eloMet && cleanMet,
  };
}

export function computeExpectedScore(effectiveElo, opponentElo) {
  return 1 / (1 + Math.pow(10, (Number(opponentElo) - Number(effectiveElo)) / 400));
}

export const ACADEMY_DIVISIONS = [
  { num: 'Division I', name: 'Rising Guild', min: 0, max: 5499, capLabel: '<= 5,499', rangeLabel: '0 – 5,499', nextDivision: 'Division II · Premier League', nextThreshold: 5500 },
  { num: 'Division II', name: 'Premier League', min: 5500, max: 8999, capLabel: '<= 8,999', rangeLabel: '5,500 – 8,999', nextDivision: 'Division III · Sovereign Citadel', nextThreshold: 9000 },
  { num: 'Division III', name: 'Sovereign Citadel', min: 9000, max: Infinity, capLabel: 'Unlimited', rangeLabel: '9,000+ Unlimited', nextDivision: null, nextThreshold: null },
];

export function resolveAcademyDivision(groupElo) {
  const val = Number(groupElo);
  return ACADEMY_DIVISIONS.find((d) => val >= d.min && val <= d.max) || ACADEMY_DIVISIONS[0];
}

export function computeGroupAcademyElo({
  top50Avg,
  groupClashElo,
  top1Elo,
  top2Elo,
  top3Elo,
}) {
  const top3Sum = Number(top1Elo) + Number(top2Elo) + Number(top3Elo);
  const total = Number(top50Avg) + Number(groupClashElo) + top3Sum;
  return {
    top50Avg: Number(Number(top50Avg).toFixed(1)),
    groupClashElo: Number(Number(groupClashElo).toFixed(1)),
    top3Sum: Number(top3Sum.toFixed(1)),
    groupAcademyElo: Number(total.toFixed(1)),
    division: resolveAcademyDivision(total),
  };
}

export function computeAntiFarmGuard({ hostElo, problemElo, rawDelta }) {
  const gap = Number(problemElo) - Number(hostElo);
  const minAllowedGap = -200;
  const clamped = gap < minAllowedGap && rawDelta > 0;
  return {
    gap,
    minAllowedGap,
    clamped,
    finalDelta: clamped ? 0 : Number(rawDelta.toFixed(2)),
    status: clamped ? 'Anti-Farm Clamped' : 'Nominal',
  };
}
