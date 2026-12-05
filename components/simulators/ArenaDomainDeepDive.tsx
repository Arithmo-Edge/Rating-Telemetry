'use client';

import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Eye, Flame, Sparkles } from 'lucide-react';
import {
  CORE_FIVE_DOMAINS,
  SEGMENT_RATING_CAPS,
  computeWeightedArenaElo,
  resolveDivision,
} from '@/data/telemetry-registry';
import { SafeTelemetryImage, type TelemetryImageKey } from '@/components/ui/TelemetryVisuals';

interface DomainDeepDiveData {
  key: string;
  imageKey: TelemetryImageKey;
  gradient: string;
  accentText: string;
  badgeClass: string;
  sampleTitle: string;
  promptSnippet: string;
  rubricHighlight: string;
  streakDeltas: number[];
}

const DOMAIN_EXTRA: Record<string, DomainDeepDiveData> = {
  'number-theory': {
    key: 'number-theory',
    imageKey: 'core-arenas',
    gradient: 'from-[#0B1120]/90 via-sky-950/75 to-[#0B1120]/60',
    accentText: 'text-[#0284C7]',
    badgeClass: 'border-sky-200 bg-sky-50 text-sky-800',
    sampleTitle: 'p-adic Valuation & Modular Lifting Telemetry',
    promptSnippet:
      'Find all primes p and positive integers n such that v_p(n^p − 1) exceeds 2p + 1 under LTE bounds.',
    rubricHighlight:
      'Expert 0–7 Rubric: 2 pts for p=2 parity split, 3 pts for Lifting-The-Exponent bound, 2 pts for complete edge classification.',
    streakDeltas: [22, 19, 25, 16, 28],
  },
  algebra: {
    key: 'algebra',
    imageKey: 'expectation',
    gradient: 'from-[#0B1120]/90 via-indigo-950/75 to-[#0B1120]/60',
    accentText: 'text-[#4F46E5]',
    badgeClass: 'border-indigo-200 bg-indigo-50 text-indigo-800',
    sampleTitle: 'Symmetric Inequality & Functional Injectivity',
    promptSnippet:
      'Determine all f : R+ → R+ satisfying f(x + f(y)) = f(x) + y + 2√(xf(y)) across cyclic bounds.',
    rubricHighlight:
      'General Mode tests rapid estimation & root checks (T+30m–3h); Expert Mode audits complete Cauchy/Jensen domain proofs (T+12h).',
    streakDeltas: [18, 24, 15, 21, 26],
  },
  geometry: {
    key: 'geometry',
    imageKey: 'hero',
    gradient: 'from-[#0B1120]/90 via-cyan-950/75 to-[#0B1120]/60',
    accentText: 'text-[#0284C7]',
    badgeClass: 'border-cyan-200 bg-cyan-50 text-cyan-800',
    sampleTitle: 'Inversive Miquel Point & Projective Harmonic Bundle',
    promptSnippet:
      'Let M be the midpoint of BC in triangle ABC. Prove the nine-point tangent inversion preserves harmonic cross-ratio.',
    rubricHighlight:
      'Find the Flaw Hack Window (6h): Peer reviewers inspect configuration degeneracy & collinearity edge cases for bonus ELO.',
    streakDeltas: [20, 17, 23, 27, 19],
  },
  combinatorics: {
    key: 'combinatorics',
    imageKey: 'academy',
    gradient: 'from-[#0B1120]/90 via-emerald-950/75 to-[#0B1120]/60',
    accentText: 'text-[#059669]',
    badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    sampleTitle: 'Graph Monovariant & Extremal Bijection',
    promptSnippet:
      'An n × n grid undergoes row/column parity flips. Find the invariant threshold guaranteeing full monochromatic termination.',
    rubricHighlight:
      '2–5 Submission Decay rewards clean first-attempt formalization without brute trial-and-error.',
    streakDeltas: [24, 20, 22, 18, 25],
  },
  mixed: {
    key: 'mixed',
    imageKey: 'championship',
    gradient: 'from-[#0B1120]/90 via-amber-950/75 to-[#0B1120]/60',
    accentText: 'text-[#D97706]',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-800',
    sampleTitle: 'Full IMO & Putnam Mixed Olympiad Simulation',
    promptSnippet:
      'Multi-day cross-discipline problem suite blending Championship ELO expectation with Track #16 All-Rounder baseline.',
    rubricHighlight:
      'Mixed Arena (#05) Expectation = f(Overall All-Rounder ELO, Championship ELO, Last 6 Contests Form).',
    streakDeltas: [26, 29, 21, 32, 34],
  },
};

export function ArenaDomainDeepDive() {
  const [activeKey, setActiveKey] = useState<string>('number-theory');
  const [showRubric, setShowRubric] = useState<boolean>(true);
  const [streakPreset, setStreakPreset] = useState<'hot' | 'balanced'>('hot');

  const activeDomain =
    CORE_FIVE_DOMAINS.find((d) => d.key === activeKey) || CORE_FIVE_DOMAINS[0];
  const extra = DOMAIN_EXTRA[activeKey] || DOMAIN_EXTRA['number-theory'];

  const streakTimeline = useMemo(() => {
    const baseGen = 1120;
    const baseExp = 840;
    let curGen = baseGen;
    let curExp = baseExp;

    return extra.streakDeltas.map((d, idx) => {
      const mod = streakPreset === 'hot' ? d : idx === 2 ? -12 : Math.round(d * 0.75);
      curGen += mod;
      curExp += streakPreset === 'hot' ? mod + 4 : idx === 2 ? -8 : mod;
      const arena = computeWeightedArenaElo(curGen, curExp);
      return {
        match: `Match #${idx + 1}`,
        delta: mod,
        genElo: curGen,
        expElo: curExp,
        arenaElo: arena,
        segment: resolveDivision(curGen, SEGMENT_RATING_CAPS),
      };
    });
  }, [extra, streakPreset]);

  const finalStep = streakTimeline[streakTimeline.length - 1];

  return (
    <div className="flex flex-col gap-6">
      {/* 5-Tab Domain Selector */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="5 Olympiad Arenas">
        {CORE_FIVE_DOMAINS.map((d) => {
          const isActive = d.key === activeKey;
          return (
            <button
              key={d.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveKey(d.key)}
              className={`min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'border-[#0B1120] bg-[#0B1120] text-cyan-300 shadow-sm'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400 hover:bg-sky-50 hover:text-sky-800'
              }`}
            >
              #{d.num} {d.name}
            </button>
          );
        })}
      </div>

      {/* Curated Dark Visual Banner + Progression Badges */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1120] p-6 text-white shadow-md">
        <div className="absolute inset-0">
          <SafeTelemetryImage imageKey={extra.imageKey} />
          <div className={`absolute inset-0 bg-gradient-to-r ${extra.gradient}`} />
        </div>

        <div className="relative z-10 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold tracking-wider text-cyan-300">
              ARENA #{activeDomain.num} · GENERAL {activeDomain.generalTrackNum} · EXPERT{' '}
              {activeDomain.expertTrackNum} · ARENA ELO {activeDomain.arenaTrackNum}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-sm">
              <Sparkles className="h-3 w-3 text-cyan-300" aria-hidden="true" />
              <span>Strict No-Mixed Domain Isolation</span>
            </span>
          </div>

          <h3 className="font-display text-2xl font-bold text-white">
            #{activeDomain.num} {activeDomain.name}
          </h3>
          <p className="max-w-3xl text-sm text-slate-200">{activeDomain.topics}</p>

          {/* Rating Cap Progression Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            {SEGMENT_RATING_CAPS.map((cap, idx) => (
              <div
                key={cap.name}
                className="flex flex-col gap-0.5 rounded-xl border border-white/15 bg-[#0B1120]/75 px-3 py-2.5 backdrop-blur-sm"
              >
                <span className="font-mono text-[10px] text-cyan-300">TIER 0{idx + 1}</span>
                <span className="font-display text-sm font-bold text-white">{cap.name}</span>
                <span className="font-mono text-[11px] text-slate-300 tabular-nums">{cap.capLabel}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Split: Sample Problem Telemetry Card + Interactive 5-Match Streak Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Sample Problem Telemetry Card */}
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/75 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`font-mono text-xs font-bold tracking-wider ${extra.accentText}`}>
              SAMPLE OLYMPIAD TELEMETRY PROBLEM
            </span>
            <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${extra.badgeClass}`}>
              {activeDomain.arenaCode}
            </span>
          </div>
          <h4 className="font-display text-lg font-bold text-[#0F172A]">{extra.sampleTitle}</h4>
          <div className="rounded-lg border border-slate-200 bg-white p-3.5 font-mono text-xs leading-relaxed text-[#0F172A]">
            {extra.promptSnippet}
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => setShowRubric((s) => !s)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0284C7] transition-colors hover:border-sky-400 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{showRubric ? 'Hide Rubric & Settlement Rule' : 'Inspect Rubric & Settlement Rule'}</span>
            </button>
            <span className="font-mono text-[11px] text-slate-500">0–7 Rubric · T+12h</span>
          </div>

          {showRubric && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-xs leading-relaxed text-emerald-950">
              <strong className="font-semibold">Scoring &amp; Arbitration Note: </strong>
              {extra.rubricHighlight}
            </div>
          )}
        </div>

        {/* Interactive 5-Match Streak Timeline */}
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Flame className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
              <span className="font-mono text-xs font-bold tracking-wider text-[#0F172A]">
                SIMULATE 5-MATCH STREAK
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setStreakPreset('hot')}
                className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                  streakPreset === 'hot'
                    ? 'border-emerald-500 bg-emerald-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700'
                }`}
              >
                5-Win Surge
              </button>
              <button
                type="button"
                onClick={() => setStreakPreset('balanced')}
                className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                  streakPreset === 'balanced'
                    ? 'border-[#0284C7] bg-[#0284C7] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700'
                }`}
              >
                4W-1L Recovery
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {streakTimeline.map((step) => (
              <div
                key={step.match}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50/80 px-3 py-2 font-mono text-xs tabular-nums"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className={`h-3.5 w-3.5 ${step.delta >= 0 ? 'text-[#059669]' : 'text-rose-500'}`}
                    aria-hidden="true"
                  />
                  <strong className="text-[#0F172A]">{step.match}</strong>
                </div>
                <span
                  className={`font-bold ${step.delta >= 0 ? 'text-[#059669]' : 'text-rose-600'}`}
                >
                  {step.delta >= 0 ? '+' : ''}
                  {step.delta} ELO
                </span>
                <span className="text-[#475569]">
                  Arena: <strong className="text-[#0284C7]">{step.arenaElo.toFixed(1)}</strong>
                </span>
                <span className="rounded border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-semibold text-[#4F46E5]">
                  {step.segment.name}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2.5 font-mono text-xs">
            <span className="flex items-center gap-1.5 text-[#059669] font-semibold">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Projected Arena ELO ({activeDomain.arenaTrackNum}): {finalStep.arenaElo.toFixed(1)}</span>
            </span>
            <span className="text-slate-500">Gen {finalStep.genElo} · Exp {finalStep.expElo}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
