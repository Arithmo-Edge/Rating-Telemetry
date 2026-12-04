import type {
  AcademyDivision,
  AllRounderCompositeResult,
  AntiFarmLockResult,
  ChampionshipCalibrationPoint,
  ChampionshipTrajectoryProfile,
  ContributionMilestone,
  CoreDomain,
  DynamicExpectationModel,
  GroupAcademyResult,
  HqMeritTier,
  SegmentRatingCap,
  ShadowBot,
  SiteMeta,
  TelemetryRoute,
  TelemetryTrack,
} from '@/types/telemetry';

export const SITE_META: SiteMeta = {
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

export const ROUTES: TelemetryRoute[] = [
  {
    id: 'home',
    label: '01. Home',
    path: '',
    href: '/',
    fullTitle: '01. Home — Master 20-ELO Telemetry Hub',
    description:
      'Official Arithmo-Edge 20-ELO Rating Telemetry Hub powered by Olympiad Edge. Explore all 20 deterministic ELO tracks, Dynamic System Expectation, 500-Seed Championship calibration, Dual-Layer Academy ELO, and live Composite Simulator.',
    accent: 'cyan',
  },
  {
    id: 'core-arenas',
    label: '02. Core 15 Arena ELOs',
    path: 'core-arenas/',
    href: '/core-arenas',
    fullTitle: '02. Core 15 Arena ELOs (General, Expert & Averages)',
    description:
      'Deterministic domain-isolated rating architecture across 5 core Olympiad disciplines (#01 Number Theory, #02 Algebra, #03 Geometry, #04 Combinatorics & Permutation, #05 Mixed Mathematical Olympiad) with Tracks #01-#15, Dynamic System Expectation, and Segment Auto-Promotion.',
    accent: 'cyan',
  },
  {
    id: 'all-rounder',
    label: '03. All-Rounder & World Cup',
    path: 'all-rounder/',
    href: '/all-rounder',
    fullTitle: '03. All-Rounder Composite & Top 128 World Cup',
    description:
      'Global unified solver index (Track #16) starting at 500, aggregating all 5 Domain Arenas, 0.35 × Championship ELO, and 0.50 × Member Academy ELO for Portal #10 (Arithmo Forge) and Annual World Cup Top 128 qualification.',
    accent: 'emerald',
  },
  {
    id: 'championship-elo',
    label: '04. Championship & 500-Seed',
    path: 'championship-elo/',
    href: '/championship-elo',
    fullTitle: '04. Championship ELO & 500-Seed Calibration',
    description:
      'High-stakes flagship tournament telemetry (Track #17) for Saturday National/Seasonal Championships and Sunday Mega Contests, calibrating Frontend 0 against an invisible 500 System Expectation Seed over 6 championships.',
    accent: 'amber',
  },
  {
    id: 'academy-elo',
    label: '05. 20th Academy ELO',
    path: 'academy-elo/',
    href: '/academy-elo',
    fullTitle: '05. 20th Academy ELO (Dual-Layer Group & Member)',
    description:
      'Two-tier institutional and member rating telemetry (Track #20) governed by strict dual-handle isolation (@username-academyname vs @username), 3 Group Academy Divisions (Rising Guild, Premier League, Sovereign Citadel), and 50%/10% cross-track feeds.',
    accent: 'violet',
  },
  {
    id: 'merit-elo',
    label: '06. Contribution, HQ & Anti-Farm',
    path: 'merit-elo/',
    href: '/merit-elo',
    fullTitle: '06. Contribution Wallet, HQ Ladder & Anti-Farm Shield',
    description:
      'Academic merit governance (Tracks #18 & #19): Contribution ELO (+5 Blog-to-Lab, +2 KaTeX Study Guidebook, +50/+100/+250/+500 wallet milestones, +200 HQ gate), 5-Tier HQ Merit Ladder (100+ to 1000+ Prime Sovereign), Shadow Bot Anti-Farm Shield (380-3140), and Zero Pay-to-Win Guarantee.',
    accent: 'emerald',
  },
];

export const CORE_FIVE_DOMAINS: CoreDomain[] = [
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

export const SEGMENT_RATING_CAPS: SegmentRatingCap[] = [
  { name: 'Initiate', min: 0, max: 1199, capLabel: 'Up to 1199', nextSegment: 'Contender', nextThreshold: 1200 },
  { name: 'Contender', min: 1200, max: 1799, capLabel: 'Up to 1799', nextSegment: 'Advanced', nextThreshold: 1800 },
  { name: 'Advanced', min: 1800, max: 2399, capLabel: 'Up to 2399', nextSegment: 'Finalist', nextThreshold: 2400 },
  { name: 'Finalist', min: 2400, max: Infinity, capLabel: '2400+ Unlimited', nextSegment: null, nextThreshold: null },
];

export const GENERAL_DIVISIONS = SEGMENT_RATING_CAPS;
export const EXPERT_DIVISIONS = SEGMENT_RATING_CAPS;

export function resolveDivision(
  elo: number,
  divisions: SegmentRatingCap[] = SEGMENT_RATING_CAPS,
): SegmentRatingCap {
  const val = Number(elo);
  return divisions.find((d) => val >= d.min && val <= d.max) || divisions[0];
}

export const TWENTY_ELO_TRACKS: TelemetryTrack[] = [
  {
    id: 1,
    code: 'TRK-01',
    category: 'General Arena',
    name: 'Number Theory General ELO',
    domain: '#01 Number Theory',
    startSeed: 200,
    formula: 'Weekly General, Ranked Duels (1–120m, 2–10p), Direct Rival & Shadow Bot · T+30m–3h',
    route: 'core-arenas/',
    href: '/core-arenas',
    tierAccent: 'cyan',
  },
  {
    id: 2,
    code: 'TRK-02',
    category: 'General Arena',
    name: 'Algebra General ELO',
    domain: '#02 Algebra',
    startSeed: 200,
    formula: 'Weekly General, Ranked Duels (1–120m, 2–10p), Direct Rival & Shadow Bot · T+30m–3h',
    route: 'core-arenas/',
    href: '/core-arenas',
    tierAccent: 'cyan',
  },
  {
    id: 3,
    code: 'TRK-03',
    category: 'General Arena',
    name: 'Geometry General ELO',
    domain: '#03 Geometry',
    startSeed: 200,
    formula: 'Weekly General, Ranked Duels (1–120m, 2–10p), Direct Rival & Shadow Bot · T+30m–3h',
    route: 'core-arenas/',
    href: '/core-arenas',
    tierAccent: 'cyan',
  },
  {
    id: 4,
    code: 'TRK-04',
    category: 'General Arena',
    name: 'Combinatorics & Permutation General ELO',
    domain: '#04 Combinatorics & Permutation',
    startSeed: 200,
    formula: 'Weekly General, Ranked Duels (1–120m, 2–10p), Direct Rival & Shadow Bot · T+30m–3h',
    route: 'core-arenas/',
    href: '/core-arenas',
    tierAccent: 'cyan',
  },
  {
    id: 5,
    code: 'TRK-05',
    category: 'General Arena',
    name: 'Mixed Mathematical Olympiad General ELO',
    domain: '#05 Mixed Mathematical Olympiad',
    startSeed: 200,
    formula: 'Weekly General, Ranked Duels (1–120m, 2–10p), Mixed Expectation · T+30m–3h',
    route: 'core-arenas/',
    href: '/core-arenas',
    tierAccent: 'cyan',
  },
  {
    id: 6,
    code: 'TRK-06',
    category: 'Expert Arena',
    name: 'Number Theory Expert ELO',
    domain: '#01 Number Theory',
    startSeed: 0,
    formula: 'Weekly Expert (0–7 rubric, 2–5 decay, Find the Flaw) · T+12h settlement',
    route: 'core-arenas/',
    href: '/core-arenas',
    tierAccent: 'violet',
  },
  {
    id: 7,
    code: 'TRK-07',
    category: 'Expert Arena',
    name: 'Algebra Expert ELO',
    domain: '#02 Algebra',
    startSeed: 0,
    formula: 'Weekly Expert (0–7 rubric, 2–5 decay, Find the Flaw) · T+12h settlement',
    route: 'core-arenas/',
    href: '/core-arenas',
    tierAccent: 'violet',
  },
  {
    id: 8,
    code: 'TRK-08',
    category: 'Expert Arena',
    name: 'Geometry Expert ELO',
    domain: '#03 Geometry',
    startSeed: 0,
    formula: 'Weekly Expert (0–7 rubric, 2–5 decay, Find the Flaw) · T+12h settlement',
    route: 'core-arenas/',
    href: '/core-arenas',
    tierAccent: 'violet',
  },
  {
    id: 9,
    code: 'TRK-09',
    category: 'Expert Arena',
    name: 'Combinatorics & Permutation Expert ELO',
    domain: '#04 Combinatorics & Permutation',
    startSeed: 0,
    formula: 'Weekly Expert (0–7 rubric, 2–5 decay, Find the Flaw) · T+12h settlement',
    route: 'core-arenas/',
    href: '/core-arenas',
    tierAccent: 'violet',
  },
  {
    id: 10,
    code: 'TRK-10',
    category: 'Expert Arena',
    name: 'Mixed Mathematical Olympiad Expert ELO',
    domain: '#05 Mixed Mathematical Olympiad',
    startSeed: 0,
    formula: 'Weekly Expert (0–7 rubric, 2–5 decay, Mixed Expectation) · T+12h',
    route: 'core-arenas/',
    href: '/core-arenas',
    tierAccent: 'violet',
  },
  {
    id: 11,
    code: 'TRK-11',
    category: 'Arena Average',
    name: 'Number Theory Arena ELO',
    domain: '#01 Number Theory',
    startSeed: 100,
    formula: 'Arena ELO = (General ELO + Expert ELO) / 2 · Initial: (200 + 0) / 2 = 100',
    route: 'core-arenas/',
    href: '/core-arenas',
    tierAccent: 'emerald',
  },
  {
    id: 12,
    code: 'TRK-12',
    category: 'Arena Average',
    name: 'Algebra Arena ELO',
    domain: '#02 Algebra',
    startSeed: 100,
    formula: 'Arena ELO = (General ELO + Expert ELO) / 2 · Initial: (200 + 0) / 2 = 100',
    route: 'core-arenas/',
    href: '/core-arenas',
    tierAccent: 'emerald',
  },
  {
    id: 13,
    code: 'TRK-13',
    category: 'Arena Average',
    name: 'Geometry Arena ELO',
    domain: '#03 Geometry',
    startSeed: 100,
    formula: 'Arena ELO = (General ELO + Expert ELO) / 2 · Initial: (200 + 0) / 2 = 100',
    route: 'core-arenas/',
    href: '/core-arenas',
    tierAccent: 'emerald',
  },
  {
    id: 14,
    code: 'TRK-14',
    category: 'Arena Average',
    name: 'Combinatorics & Permutation Arena ELO',
    domain: '#04 Combinatorics & Permutation',
    startSeed: 100,
    formula: 'Arena ELO = (General ELO + Expert ELO) / 2 · Initial: (200 + 0) / 2 = 100',
    route: 'core-arenas/',
    href: '/core-arenas',
    tierAccent: 'emerald',
  },
  {
    id: 15,
    code: 'TRK-15',
    category: 'Arena Average',
    name: 'Mixed Mathematical Olympiad Arena ELO',
    domain: '#05 Mixed Mathematical Olympiad',
    startSeed: 100,
    formula: 'Arena ELO = (General ELO + Expert ELO) / 2 · Initial: (200 + 0) / 2 = 100',
    route: 'core-arenas/',
    href: '/core-arenas',
    tierAccent: 'emerald',
  },
  {
    id: 16,
    code: 'TRK-16',
    category: 'Composite Macro',
    name: 'Overall All-Rounder ELO',
    domain: 'Global Standing',
    startSeed: 500,
    formula: 'Σ (i=1 to 5) [Arena ELO_i] + (0.35 × Championship ELO) + (0.50 × Member Academy ELO)',
    route: 'all-rounder/',
    href: '/all-rounder',
    tierAccent: 'amber',
  },
  {
    id: 17,
    code: 'TRK-17',
    category: 'Championship',
    name: 'Championship ELO',
    domain: 'Contests #1–#6',
    startSeed: 0,
    formula: 'Frontend starts at 0 · Calibrated across 6 championships vs invisible 500 seed (35% All-Rounder weight)',
    route: 'championship-elo/',
    href: '/championship-elo',
    tierAccent: 'amber',
  },
  {
    id: 18,
    code: 'TRK-18',
    category: 'Ecosystem Merit',
    name: 'Contribution ELO',
    domain: 'Non-HQ Solvers',
    startSeed: 0,
    formula: '+5 Blog-to-Lab · +2 KaTeX Guidebook · Dynamic Forge · 10% Member Academy · Wallet +50/+100/+250/+500',
    route: 'merit-elo/',
    href: '/merit-elo',
    tierAccent: 'amber',
  },
  {
    id: 19,
    code: 'TRK-19',
    category: 'Ecosystem Merit',
    name: 'HQ (High Quality) ELO',
    domain: 'Headquarters Officers',
    startSeed: 100,
    formula: 'Starts at 100 post-induction (No backdated ELO) · 5-Tier Merit Ladder (100+ to 1000+)',
    route: 'merit-elo/',
    href: '/merit-elo',
    tierAccent: 'amber',
  },
  {
    id: 20,
    code: 'TRK-20',
    category: 'Academy Dual-Layer',
    name: 'Academy ELO (Group + Member)',
    domain: 'Institutional & Member',
    startSeed: 0,
    formula: 'Dual-Layer: Group Academy ELO + Member Academy ELO (50% All-Rounder + 10% Contribution)',
    route: 'academy-elo/',
    href: '/academy-elo',
    tierAccent: 'amber',
  },
];

export const HOME_SIMULATOR_ARENAS = [
  { key: 'alg', label: 'Algebra', genDefault: 200, expDefault: 0, genTrack: '#02', expTrack: '#07' },
  { key: 'cmb', label: 'Combinatorics', genDefault: 200, expDefault: 0, genTrack: '#04', expTrack: '#09' },
  { key: 'geo', label: 'Geometry', genDefault: 200, expDefault: 0, genTrack: '#03', expTrack: '#08' },
  { key: 'nt', label: 'Number Theory', genDefault: 200, expDefault: 0, genTrack: '#01', expTrack: '#06' },
  { key: 'mix', label: 'Mixed Arena', genDefault: 200, expDefault: 0, genTrack: '#05', expTrack: '#10' },
] as const;

export const HOME_SIMULATOR_PRESETS = [
  { id: 'baseline', label: 'Seed Baseline', gen: 200, exp: 0, champ: 500, academy: 340 },
  { id: 'forge', label: '1500+ Forge Preset', gen: 360, exp: 140, champ: 620, academy: 460 },
  { id: 'worldcup', label: 'Top 128 World Cup', gen: 520, exp: 310, champ: 880, academy: 640 },
] as const;

export const ALL_ROUNDER_ARENA_INPUTS = [
  { id: 'ar-nt', label: '#01 Number Theory Arena ELO', track: 'Track #11', defaultVal: 100 },
  { id: 'ar-alg', label: '#02 Algebra Arena ELO', track: 'Track #12', defaultVal: 100 },
  { id: 'ar-geo', label: '#03 Geometry Arena ELO', track: 'Track #13', defaultVal: 100 },
  { id: 'ar-cmb', label: '#04 Combinatorics Arena ELO', track: 'Track #14', defaultVal: 100 },
  { id: 'ar-mix', label: '#05 Mixed Olympiad Arena ELO', track: 'Track #15', defaultVal: 100 },
] as const;

export const DYNAMIC_EXPECTATION_MODELS: DynamicExpectationModel[] = [
  {
    scope: 'Single-Domain Arenas (#01–#04)',
    domains: '#01 Number Theory, #02 Algebra, #03 Geometry, #04 Combinatorics & Permutation',
    inputs: 'Specific Arena ELO + Overall All-Rounder ELO + Last 6 Contests Form',
    formula: 'Expectation = f(Specific Arena ELO, Overall All-Rounder ELO, Last 6 Contests Form)',
    rationale:
      'Anchors single-domain performance while calibrating against unified Overall All-Rounder standing and recent 6-contest trajectory.',
  },
  {
    scope: 'Mixed Arena (#05)',
    domains: '#05 Mixed Mathematical Olympiad',
    inputs: 'Overall All-Rounder ELO + Championship ELO + Last 6 Contests Form',
    formula: 'Expectation = f(Overall All-Rounder ELO, Championship ELO, Last 6 Contests Form)',
    rationale:
      'Anchors full IMO & Putnam simulation rounds using Overall All-Rounder ELO, Championship ELO, and recent 6-contest trajectory.',
  },
];

export const SHADOW_BOTS: ShadowBot[] = [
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

export const CONTRIBUTION_MILESTONES: ContributionMilestone[] = [
  { tier: 'Wallet Milestone 1', delta: '+50', label: 'Free Arithmo Wallet Credit Unlock', requirement: 'Reach +50 Contribution ELO' },
  { tier: 'Wallet Milestone 2', delta: '+100', label: 'Free Arithmo Wallet Credit Unlock', requirement: 'Reach +100 Contribution ELO' },
  { tier: 'HQ Induction Gate', delta: '+200', label: 'Headquarters (HQ) Eligibility Gate', requirement: '+200 Contribution ELO + 6 consecutive clean matches + Prime Sovereign approval' },
  { tier: 'Wallet Milestone 3', delta: '+250', label: 'Free Arithmo Wallet Credit Unlock', requirement: 'Reach +250 Contribution ELO' },
  { tier: 'Wallet Milestone 4', delta: '+500', label: 'Free Arithmo Wallet Credit Unlock', requirement: 'Reach +500 Contribution ELO' },
];

export const HQ_MERIT_LADDER: HqMeritTier[] = [
  { tier: 'Tier 01 · Core Sentinel', threshold: '100+ HQ ELO', perk: 'Free Plus Subscription', authority: 'Standard HQ problem authoring & blind test-solving' },
  { tier: 'Tier 02 · Problem Architect', threshold: '300+ HQ ELO', perk: 'Free Pro Subscription', authority: 'Contest problem curation & quality rubric review' },
  { tier: 'Tier 03 · Round Coordinator', threshold: '500+ HQ ELO', perk: 'Free Pro+ Subscription', authority: 'Round orchestration & Find the Flaw arbitration support' },
  { tier: 'Tier 04 · Chief Arbiter', threshold: '750+ HQ ELO', perk: 'Free Singularity + HQ AI', authority: 'Senior appeal adjudication & audit verification' },
  {
    tier: 'Tier 05 · Prime Sovereign',
    threshold: '1000+ HQ ELO · Top 3 Officers Only',
    perk: 'All Unlimited',
    authority: 'Final appeal & disciplinary authority (can deduct HQ ELO, demote Tiers, or permanently ban lower-tier officers for bias or negligence)',
  },
];

export const CHAMPIONSHIP_CALIBRATION_CURVE: ChampionshipCalibrationPoint[] = [
  { step: 0, label: 'Pre-Round', displayElo: 0, backendSeed: 500, phase: 'Initial public state', note: 'Public profile displays 0 while backend holds invisible 500 System Expectation Seed.' },
  { step: 1, label: 'Contest #1', displayElo: 118, backendSeed: 500, phase: 'Calibration Round 1 of 6', note: 'First flagship championship settled against invisible 500 seed.' },
  { step: 2, label: 'Contest #2', displayElo: 245, backendSeed: 500, phase: 'Calibration Round 2 of 6', note: 'Consistent performance ramps visible Championship ELO without artificial spikes.' },
  { step: 3, label: 'Contest #3', displayElo: 362, backendSeed: 500, phase: 'Calibration Round 3 of 6', note: 'Mid-window convergence toward the invisible 500 System Expectation Seed.' },
  { step: 4, label: 'Contest #4', displayElo: 448, backendSeed: 500, phase: 'Calibration Round 4 of 6', note: 'Approaching full backend expectation parity.' },
  { step: 5, label: 'Contest #5', displayElo: 510, backendSeed: 500, phase: 'Interpolated Transition Step', note: 'Interpolated transition step toward full 500-seed calibration.' },
  { step: 6, label: 'Contest #6', displayElo: 564, backendSeed: 500, phase: 'Fully Calibrated', note: 'Fully Calibrated against the 500-seed after 6 championships.' },
];

export const CHAMPIONSHIP_TRAJECTORY_PROFILES: ChampionshipTrajectoryProfile[] = [
  {
    id: 'consistent',
    label: 'Consistent-Performer',
    badge: 'Canonical Benchmark',
    summary:
      'Canonical consistent-performer benchmark curve: Pre-Round: 0 → Contest #1: 118 → Contest #2: 245 → Contest #3: 362 → Contest #4: 448 → Contest #6: 564 (with Contest #5: 510 as the interpolated transition step toward full 500-seed calibration).',
    points: CHAMPIONSHIP_CALIBRATION_CURVE,
  },
  {
    id: 'prodigy',
    label: 'Prodigy Surge',
    badge: 'High-Gain Simulation',
    summary:
      'Simulated top-decile surge beating 500-seed backend expectation across every flagship contest, accelerating past 500 parity by Contest #4.',
    points: [
      { step: 0, label: 'Pre-Round', displayElo: 0, backendSeed: 500, phase: 'Initial public state', note: 'Public profile starts at 0 against the invisible 500 System Expectation Seed.' },
      { step: 1, label: 'Contest #1', displayElo: 158, backendSeed: 500, phase: 'Calibration Round 1 of 6', note: 'Strong podium finish earns high early provisional step against 500 seed.' },
      { step: 2, label: 'Contest #2', displayElo: 320, backendSeed: 500, phase: 'Calibration Round 2 of 6', note: 'Second top-decile finish closes two-thirds of the visible gap rapidly.' },
      { step: 3, label: 'Contest #3', displayElo: 465, backendSeed: 500, phase: 'Calibration Round 3 of 6', note: 'Approaching 500-seed parity ahead of standard schedule.' },
      { step: 4, label: 'Contest #4', displayElo: 572, backendSeed: 500, phase: 'Calibration Round 4 of 6', note: 'Surpasses the 500 invisible backend seed as consistent elite performance locks in.' },
      { step: 5, label: 'Contest #5', displayElo: 650, backendSeed: 500, phase: 'Calibration Round 5 of 6', note: 'Sustained upper-bracket scoring boosts Track #16 cross-feed.' },
      { step: 6, label: 'Contest #6', displayElo: 718, backendSeed: 500, phase: 'Fully Calibrated', note: 'Full 6-contest calibration concludes well above 500 expectation seed.' },
    ],
  },
  {
    id: 'steady',
    label: 'Steady Climb',
    badge: 'Median-Band Simulation',
    summary:
      'Simulated median-band progression converging smoothly up to the invisible 500 System Expectation Seed by Contest #6 without downward volatility.',
    points: [
      { step: 0, label: 'Pre-Round', displayElo: 0, backendSeed: 500, phase: 'Initial public state', note: 'Public profile starts at 0 while backend holds invisible 500 seed.' },
      { step: 1, label: 'Contest #1', displayElo: 84, backendSeed: 500, phase: 'Calibration Round 1 of 6', note: 'Measured opening round anchors baseline championship tracking.' },
      { step: 2, label: 'Contest #2', displayElo: 172, backendSeed: 500, phase: 'Calibration Round 2 of 6', note: 'Gradual upward climb across seasonal national rounds.' },
      { step: 3, label: 'Contest #3', displayElo: 265, backendSeed: 500, phase: 'Calibration Round 3 of 6', note: 'Mid-window stability confirms true rating trajectory.' },
      { step: 4, label: 'Contest #4', displayElo: 356, backendSeed: 500, phase: 'Calibration Round 4 of 6', note: 'Steady convergence toward backend expectation parity.' },
      { step: 5, label: 'Contest #5', displayElo: 432, backendSeed: 500, phase: 'Calibration Round 5 of 6', note: 'Entering final calibration round near 500 expectation band.' },
      { step: 6, label: 'Contest #6', displayElo: 502, backendSeed: 500, phase: 'Fully Calibrated', note: 'Completes 6-contest window aligned right at the 500-seed baseline.' },
    ],
  },
];

export const ACADEMY_DIVISIONS: AcademyDivision[] = [
  { num: 'Division I', name: 'Rising Guild', min: 0, max: 5499, capLabel: '<= 5,499', rangeLabel: '0 – 5,499', nextDivision: 'Division II · Premier League', nextThreshold: 5500 },
  { num: 'Division II', name: 'Premier League', min: 5500, max: 8999, capLabel: '<= 8,999', rangeLabel: '5,500 – 8,999', nextDivision: 'Division III · Sovereign Citadel', nextThreshold: 9000 },
  { num: 'Division III', name: 'Sovereign Citadel', min: 9000, max: Infinity, capLabel: 'Unlimited', rangeLabel: '9,000+ Unlimited', nextDivision: null, nextThreshold: null },
];

export const ACADEMY_PRESETS = [
  { id: 'rising', label: 'Rising Guild Preset', top50: 850, clash: 680, m1: 1150, m2: 1040, m3: 960, member: 400 },
  { id: 'premier', label: 'Premier League Preset', top50: 1320, clash: 1180, m1: 1720, m2: 1580, m3: 1460, member: 760 },
  { id: 'sovereign', label: 'Sovereign Citadel Preset', top50: 1940, clash: 1650, m1: 2320, m2: 2110, m3: 1980, member: 1240 },
] as const;

export function computeArenaAverage(generalElo: number, expertElo: number): number {
  return Number((0.5 * Number(generalElo) + 0.5 * Number(expertElo)).toFixed(1));
}

export function computeAllRounderComposite({
  arenaAverages,
  championshipElo,
  memberAcademyElo,
  cleanMatches = 6,
}: {
  arenaAverages: number[];
  championshipElo: number;
  memberAcademyElo: number;
  cleanMatches?: number;
}): AllRounderCompositeResult {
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

export function computeExpectedScore(effectiveElo: number, opponentElo: number): number {
  return 1 / (1 + Math.pow(10, (Number(opponentElo) - Number(effectiveElo)) / 400));
}

export function resolveAcademyDivision(groupElo: number): AcademyDivision {
  const val = Number(groupElo);
  return ACADEMY_DIVISIONS.find((d) => val >= d.min && val <= d.max) || ACADEMY_DIVISIONS[0];
}

export function computeGroupAcademyElo({
  top50Avg,
  groupClashElo,
  top1Elo,
  top2Elo,
  top3Elo,
}: {
  top50Avg: number;
  groupClashElo: number;
  top1Elo: number;
  top2Elo: number;
  top3Elo: number;
}): GroupAcademyResult {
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

export function computeAntiFarmLock({
  solverArenaElo,
  botElo,
}: {
  solverArenaElo: number;
  botElo: number;
}): AntiFarmLockResult {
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
