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
  { id: 18, code: 'TRK-18', category: 'Ecosystem Merit', name: 'Contribution ELO', domain: 'Non-HQ Solvers', startSeed: 0, formula: '+5 Blog-to-Lab · +2 KaTeX Guidebook · Dynamic Forge · 10% Member Academy · Wallet +50/+100/+250/+500', route: 'merit-elo/' },
  { id: 19, code: 'TRK-19', category: 'Ecosystem Merit', name: 'HQ (High Quality) ELO', domain: 'Headquarters Officers', startSeed: 100, formula: 'Starts at 100 post-induction (No backdated ELO) · 5-Tier Merit Ladder (100+ to 1000+)', route: 'merit-elo/' },
  { id: 20, code: 'TRK-20', category: 'Academy Dual-Layer', name: 'Academy ELO (Group + Member)', domain: 'Institutional & Member', startSeed: 0, formula: 'Dual-Layer: Group Academy ELO + Member Academy ELO (50% All-Rounder + 10% Contribution)', route: 'academy-elo/' },
];

export const DYNAMIC_EXPECTATION_MODELS = [
  {
    scope: 'Single-Domain Arenas (#01–#04)',
    domains: '#01 Number Theory, #02 Algebra, #03 Geometry, #04 Combinatorics & Permutation',
    inputs: 'Specific Arena ELO + Overall All-Rounder ELO + Last 6 Contests Form',
    formula: 'Expectation = f(Specific Arena ELO, Overall All-Rounder ELO, Last 6 Contests Form)',
    rationale: 'Anchors single-domain performance while calibrating against unified Overall All-Rounder standing and recent 6-contest trajectory.',
  },
  {
    scope: 'Mixed Arena (#05)',
    domains: '#05 Mixed Mathematical Olympiad',
    inputs: 'Overall All-Rounder ELO + Championship ELO + Last 6 Contests Form',
    formula: 'Expectation = f(Overall All-Rounder ELO, Championship ELO, Last 6 Contests Form)',
    rationale: 'Anchors full IMO & Putnam simulation rounds using Overall All-Rounder ELO, Championship ELO, and recent 6-contest trajectory.',
  },
];

export const SHADOW_BOTS = [
  { id: 1, handle: 'Spark BOT', archetype: 'Calibration Band 01', targetElo: 380, domain: 'Number Theory', purpose: 'Entry Shadow Bot calibration anchor (380 ELO)' },
  { id: 2, handle: 'Shadow BOT #02', archetype: 'Calibration Band 02', targetElo: 630, domain: 'Algebra', purpose: 'Initiate tier computational sparring (630 ELO)' },
  { id: 3, handle: 'Shadow BOT #03', archetype: 'Calibration Band 03', targetElo: 880, domain: 'Geometry', purpose: 'Initiate upper-band sparring (880 ELO)' },
  { id: 4, handle: 'Shadow BOT #04', archetype: 'Calibration Band 04', targetElo: 1130, domain: 'Combinatorics & Permutation', purpose: 'Initiate ceiling test before 1199 cap (1130 ELO)' },
  { id: 5, handle: 'Shadow BOT #05', archetype: 'Calibration Band 05', targetElo: 1380, domain: 'Number Theory', purpose: 'Contender tier calibration anchor (1380 ELO)' },
  { id: 6, handle: 'Shadow BOT #06', archetype: 'Calibration Band 06', targetElo: 1630, domain: 'Algebra', purpose: 'Contender mid-band calibration anchor (1630 ELO)' },
  { id: 7, handle: 'Shadow BOT #07', archetype: 'Calibration Band 07', targetElo: 1880, domain: 'Geometry', purpose: 'Advanced tier entry anchor above 1799 cap (1880 ELO)' },
  { id: 8, handle: 'Shadow BOT #08', archetype: 'Calibration Band 08', targetElo: 2130, domain: 'Combinatorics & Permutation', purpose: 'Advanced mid-band calibration anchor (2130 ELO)' },
  { id: 9, handle: 'Shadow BOT #09', archetype: 'Calibration Band 09', targetElo: 2380, domain: 'Mixed Mathematical Olympiad', purpose: 'Advanced ceiling anchor before 2399 cap (2380 ELO)' },
  { id: 10, handle: 'Shadow BOT #10', archetype: 'Calibration Band 10', targetElo: 2630, domain: 'Number Theory', purpose: 'Finalist tier Olympiad anchor (2630 ELO)' },
  { id: 11, handle: 'Shadow BOT #11', archetype: 'Calibration Band 11', targetElo: 2880, domain: 'Mixed Mathematical Olympiad', purpose: 'High-Finalist calibration anchor (2880 ELO)' },
  { id: 12, handle: 'Apex BOT', archetype: 'Calibration Band 12', targetElo: 3140, domain: 'Mixed Mathematical Olympiad', purpose: 'Ceiling AI Shadow Bot calibration anchor (3140 ELO)' },
];

export const CONTRIBUTION_MILESTONES = [
  { tier: 'Wallet Milestone 1', delta: '+50', label: 'Free Arithmo Wallet Credit Unlock', requirement: 'Reach +50 Contribution ELO' },
  { tier: 'Wallet Milestone 2', delta: '+100', label: 'Free Arithmo Wallet Credit Unlock', requirement: 'Reach +100 Contribution ELO' },
  { tier: 'HQ Induction Gate', delta: '+200', label: 'Headquarters (HQ) Eligibility Gate', requirement: '+200 Contribution ELO + 6 consecutive clean matches + Prime Sovereign approval' },
  { tier: 'Wallet Milestone 3', delta: '+250', label: 'Free Arithmo Wallet Credit Unlock', requirement: 'Reach +250 Contribution ELO' },
  { tier: 'Wallet Milestone 4', delta: '+500', label: 'Free Arithmo Wallet Credit Unlock', requirement: 'Reach +500 Contribution ELO' },
];

export const HQ_MERIT_LADDER = [
  { tier: 'Tier 01 · Core Sentinel', threshold: '100+ HQ ELO', perk: 'Free Plus Subscription', authority: 'Standard HQ problem authoring & blind test-solving' },
  { tier: 'Tier 02 · Problem Architect', threshold: '300+ HQ ELO', perk: 'Free Pro Subscription', authority: 'Contest problem curation & quality rubric review' },
  { tier: 'Tier 03 · Round Coordinator', threshold: '500+ HQ ELO', perk: 'Free Pro+ Subscription', authority: 'Round orchestration & Find the Flaw arbitration support' },
  { tier: 'Tier 04 · Chief Arbiter', threshold: '750+ HQ ELO', perk: 'Free Singularity + HQ AI', authority: 'Senior appeal adjudication & audit verification' },
  { tier: 'Tier 05 · Prime Sovereign', threshold: '1000+ HQ ELO · Top 3 Officers Only', perk: 'All Unlimited', authority: 'Final appeal & disciplinary authority (can deduct HQ ELO, demote Tiers, or permanently ban lower-tier officers for bias or negligence)' },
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

export function computeAntiFarmLock({ solverArenaElo, botElo }) {
  const solver = Number(solverArenaElo);
  const bot = Number(botElo);
  const locked = bot < solver;
  return {
    solverArenaElo: solver,
    botElo: bot,
    locked,
    diff: bot - solver,
    badge: locked ? 'LOCKED: UNRATED (Anti-Farm Active)' : 'UNLOCKED: 100% RATED',
    ruleText: locked
      ? `Bot ELO (${bot}) < Live Domain Arena ELO (${solver}) — match is mandatorily locked as Unrated.`
      : `Bot ELO (${bot}) >= Live Domain Arena ELO (${solver}) — match qualifies as 100% Rated.`,
  };
}
