export type RouteId =
  | 'home'
  | 'core-arenas'
  | 'all-rounder'
  | 'championship-elo'
  | 'academy-elo'
  | 'merit-elo'
  | 'tiers-and-ranks';

export type TrackCategory =
  | 'General Arena'
  | 'Expert Arena'
  | 'Weighted Arena'
  | 'Composite Macro'
  | 'Championship'
  | 'Ecosystem Merit'
  | 'Academy Dual-Layer';

export interface FounderMeta {
  name: string;
  handle: string;
  role: string;
}

export interface SisterPortalMeta {
  name: string;
  url: string;
  role: string;
}

export interface SiteMeta {
  brand: string;
  hubTitle: string;
  poweredBy: string;
  canonicalBase: string;
  sourceRepo: string;
  founders: FounderMeta[];
  sisterPortals: SisterPortalMeta[];
}

export interface TelemetryRoute {
  id: RouteId;
  label: string;
  path: string;
  href: string;
  fullTitle: string;
  description: string;
  accent: 'cyan' | 'emerald' | 'amber' | 'violet';
}

export interface CoreDomain {
  key: 'number-theory' | 'algebra' | 'geometry' | 'combinatorics' | 'mixed';
  num: string;
  name: string;
  topics: string;
  generalCode: string;
  expertCode: string;
  arenaCode: string;
  generalTrackNum: string;
  expertTrackNum: string;
  arenaTrackNum: string;
  rolloutStatus?: string;
}

export interface StagedRolloutPhase {
  id: string;
  phaseBadge: string;
  dateWindow: string;
  title: string;
  statusLabel: string;
  accent: 'cyan' | 'indigo' | 'amber' | 'emerald';
  summary: string;
  highlights: string[];
}

export interface EcosystemPortalBadge {
  portalCode: string;
  name: string;
  statusBadge: string;
  launchWindow: string;
  accent: 'cyan' | 'emerald' | 'amber' | 'indigo';
  description: string;
  href?: string;
  external?: boolean;
}

export interface SegmentRatingCap {
  name: 'Initiate' | 'Contender' | 'Advanced' | 'Finalist';
  min: number;
  max: number;
  capLabel: string;
  nextSegment: string | null;
  nextThreshold: number | null;
}

export interface TelemetryTrack {
  id: number;
  code: string;
  category: TrackCategory;
  name: string;
  domain: string;
  startSeed: number;
  formula: string;
  route: string;
  href: string;
  tierAccent: 'cyan' | 'violet' | 'emerald' | 'amber';
  rolloutTag?: string;
}

export interface DynamicExpectationModel {
  scope: string;
  domains: string;
  inputs: string;
  formula: string;
  rationale: string;
}

export interface ShadowBot {
  id: number;
  handle: string;
  archetype: string;
  targetElo: number;
  domain: string;
  purpose: string;
}

export interface ContributionMilestone {
  tier: string;
  delta: string;
  label: string;
  requirement: string;
}

export interface HqMeritTier {
  tier: string;
  threshold: string;
  perk: string;
  authority: string;
}

export interface ChampionshipCalibrationPoint {
  step: number;
  label: string;
  displayElo: number;
  backendSeed: number;
  phase: string;
  note: string;
}

export interface ChampionshipTrajectoryProfile {
  id: 'consistent' | 'prodigy' | 'steady';
  label: string;
  badge: string;
  summary: string;
  points: ChampionshipCalibrationPoint[];
}

export interface AcademyDivision {
  num: string;
  name: 'Rising Guild' | 'Premier League' | 'Sovereign Citadel';
  min: number;
  max: number;
  capLabel: string;
  rangeLabel: string;
  nextDivision: string | null;
  nextThreshold: number | null;
}

export interface AllRounderCompositeResult {
  baseSeed: number;
  rmsComponent: number;
  champContrib: number;
  academyContrib: number;
  overallAllRounder: number;
  academyActive: boolean;
  forgeEloMet: boolean;
  forgeCleanMet: boolean;
  forgeEligible: boolean;
}

export interface GroupAcademyResult {
  top50Avg: number;
  groupClashElo: number;
  top3Sum: number;
  groupAcademyElo: number;
  division: AcademyDivision;
}

export interface AntiFarmLockResult {
  solverArenaElo: number;
  botElo: number;
  locked: boolean;
  diff: number;
  badge: string;
  ruleText: string;
}

export type RankTierVisualTone =
  | 'slate'
  | 'cyan'
  | 'indigo'
  | 'emerald'
  | 'violet'
  | 'gold';

export interface CoreArenaRankBand {
  band: string;
  min: number;
  max: number;
  nt: string;
  alg: string;
  geo: string;
  comb: string;
  mixed: string;
  significance: string;
  gateNote?: string;
  tone: RankTierVisualTone;
}

export interface CoreArenaTierDetail {
  band: string;
  min: number;
  max: number;
  title: string;
  meaning: string;
  milestone: string;
  tone: RankTierVisualTone;
  isForgeGate?: boolean;
}

export interface CoreArenaDeepProfile {
  key: 'number-theory' | 'algebra' | 'geometry' | 'combinatorics' | 'mixed';
  num: string;
  shortLabel: string;
  name: string;
  generalTrack: string;
  expertTrack: string;
  arenaTrack: string;
  formulaText: string;
  mechanicsSummary: string;
  expectationNote: string;
  tiers: CoreArenaTierDetail[];
}

export interface MacroRankTier {
  band: string;
  title: string;
  significance: string;
  gateOrPerk?: string;
  highlight?: boolean;
}

export interface MacroOverviewSummaryRow {
  trackLabel: string;
  trackTitle: string;
  tierCountLabel: string;
  rangeLabel: string;
  formulaAndSeed: string;
  keyHighlights: string;
  anchorId: string;
  accent: 'cyan' | 'indigo' | 'emerald' | 'amber' | 'violet';
}
