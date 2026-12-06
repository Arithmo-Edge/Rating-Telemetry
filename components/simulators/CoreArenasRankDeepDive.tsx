'use client';

import React, { useMemo, useState } from 'react';
import { Award, Check, Copy, Crown, RotateCcw, ShieldCheck } from 'lucide-react';
import {
  CORE_ARENA_DEEP_PROFILES,
  SEGMENT_RATING_CAPS,
  computeWeightedArenaElo,
  resolveCoreArenaRankBand,
  resolveDivision,
} from '@/data/telemetry-registry';
import type { RankTierVisualTone } from '@/types/telemetry';
import { TelemetrySlider } from '@/components/ui/TelemetrySlider';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useToast } from '@/components/ui/ToastProvider';

type ArenaFilterKey = 'all' | 'number-theory' | 'algebra' | 'geometry' | 'combinatorics' | 'mixed';

function getTierCardStyles(tone: RankTierVisualTone, isForgeGate?: boolean) {
  if (isForgeGate) {
    return {
      card: 'border-emerald-400 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 shadow-sm',
      band: 'border-emerald-300 bg-emerald-100/80 text-[#059669]',
      title: 'text-[#0F172A]',
    };
  }
  switch (tone) {
    case 'slate':
      return {
        card: 'border-slate-200 bg-white',
        band: 'border-slate-300 bg-slate-100 text-slate-700',
        title: 'text-[#0F172A]',
      };
    case 'cyan':
      return {
        card: 'border-sky-200 bg-white hover:border-sky-300',
        band: 'border-sky-300 bg-sky-50 text-[#0284C7]',
        title: 'text-[#0F172A]',
      };
    case 'indigo':
      return {
        card: 'border-indigo-200 bg-white hover:border-indigo-300',
        band: 'border-indigo-300 bg-indigo-50 text-[#4F46E5]',
        title: 'text-[#0F172A]',
      };
    case 'emerald':
      return {
        card: 'border-emerald-300 bg-emerald-50/40',
        band: 'border-emerald-300 bg-emerald-50 text-[#059669]',
        title: 'text-[#0F172A]',
      };
    case 'violet':
      return {
        card: 'border-violet-200 bg-gradient-to-br from-violet-50/55 via-white to-indigo-50/40 hover:border-violet-300',
        band: 'border-violet-300 bg-violet-50 text-violet-700',
        title: 'text-[#0F172A]',
      };
    case 'gold':
      return {
        card: 'border-amber-400/80 bg-gradient-to-br from-[#0B1120] via-[#111C35] to-[#1E1B4B] text-white shadow-md',
        band: 'border-amber-400/60 bg-amber-500/20 text-amber-300',
        title: 'text-amber-200',
      };
  }
}

export function CoreArenasRankDeepDive() {
  const { copyText } = useToast();
  const [activeFilter, setActiveFilter] = useState<ArenaFilterKey>('all');
  const [calcArenaKey, setCalcArenaKey] =
    useState<Exclude<ArenaFilterKey, 'all'>>('number-theory');
  const [genElo, setGenElo] = useState<number>(200);
  const [expElo, setExpElo] = useState<number>(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const arenaAverage = computeWeightedArenaElo(genElo, expElo);
  const matchedBand = useMemo(() => resolveCoreArenaRankBand(arenaAverage), [arenaAverage]);
  const genSeg = resolveDivision(genElo, SEGMENT_RATING_CAPS);
  const expSeg = resolveDivision(expElo, SEGMENT_RATING_CAPS);

  const resolvedTitle = useMemo(() => {
    switch (calcArenaKey) {
      case 'number-theory':
        return matchedBand.nt;
      case 'algebra':
        return matchedBand.alg;
      case 'geometry':
        return matchedBand.geo;
      case 'combinatorics':
        return matchedBand.comb;
      case 'mixed':
        return matchedBand.mixed;
    }
  }, [calcArenaKey, matchedBand]);

  const visibleArenas = useMemo(() => {
    if (activeFilter === 'all') return CORE_ARENA_DEEP_PROFILES;
    return CORE_ARENA_DEEP_PROFILES.filter((a) => a.key === activeFilter);
  }, [activeFilter]);

  const handleCopyFormula = async (key: string, formulaText: string) => {
    await copyText(formulaText, 'Copied formula to clipboard');
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <section
      id="core-arenas-ranks"
      className="scroll-mt-24 flex flex-col gap-8 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
    >
      <SectionHeading
        id="core-arenas-ranks"
        title="Modules 01–05 · Core 5 Olympiad Arenas (10 Deep-Dive Sub-Sections)"
        lead="Filter individual domains or preview your exact canonical title dynamically using Weighted (70/30) Arena Rank ELO = round((0.70 × Expert ELO) + (0.30 × General ELO)). Every arena enforces Strict No-Mixed isolation across all 12 rating tiers."
      />

      {/* Interactive Arena Quick-Filter Bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
          ARENA QUICK-FILTER BAR
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all' as const, label: 'Show All 5 Arenas' },
            { id: 'number-theory' as const, label: '#01 Number Theory' },
            { id: 'algebra' as const, label: '#02 Algebra' },
            { id: 'geometry' as const, label: '#03 Geometry' },
            { id: 'combinatorics' as const, label: '#04 Combinatorics' },
            { id: 'mixed' as const, label: '#05 Mixed Olympiad' },
          ].map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`min-h-[38px] rounded-lg border px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'border-[#0284C7] bg-[#0284C7] text-white shadow-xs'
                    : 'border-slate-200 bg-white text-[#475569] hover:border-sky-400 hover:text-[#0F172A]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live "Test Your Arena Title" Mini-Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-5 rounded-2xl border border-indigo-200 bg-gradient-to-br from-sky-50/60 via-white to-indigo-50/60 p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
                LIVE &quot;TEST YOUR ARENA TITLE&quot; MINI-CALCULATOR
              </div>
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                Compute Weighted (70/30) = round(0.70 × Expert + 0.30 × General) &amp; Preview Rank
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                setGenElo(200);
                setExpElo(0);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-slate-700 hover:border-sky-400 hover:text-[#0284C7] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset (200 / 0)</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {CORE_ARENA_DEEP_PROFILES.map((a) => {
              const active = calcArenaKey === a.key;
              return (
                <button
                  key={a.key}
                  type="button"
                  onClick={() => setCalcArenaKey(a.key)}
                  className={`rounded-md border px-2.5 py-1 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border-[#4F46E5] bg-[#4F46E5] text-white'
                      : 'border-slate-200 bg-white text-[#475569] hover:border-indigo-300'
                  }`}
                >
                  {a.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TelemetrySlider
              id="tier-calc-gen"
              label="General ELO (Default 200)"
              value={genElo}
              min={0}
              max={3400}
              maxInput={4000}
              step={10}
              badgeText={genSeg.name}
              valueAccentClass="text-[#0284C7]"
              onChange={setGenElo}
            />
            <TelemetrySlider
              id="tier-calc-exp"
              label="Expert ELO (Default 0)"
              value={expElo}
              min={0}
              max={3400}
              maxInput={4000}
              step={10}
              badgeText={expSeg.name}
              valueAccentClass="text-[#4F46E5]"
              onChange={setExpElo}
            />
          </div>
        </div>

        {/* Live Earned Title Card */}
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-800 bg-[#0B1120] p-5 text-white shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
              EARNED ARENA TITLE · BAND {matchedBand.band}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-cyan-300 tabular-nums">
              Weighted (70/30): {arenaAverage} ELO
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2.5">
              <Award className="h-6 w-6 text-amber-300 shrink-0" aria-hidden="true" />
              <div className="font-display text-2xl font-bold text-white">{resolvedTitle}</div>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">{matchedBand.significance}</p>
          </div>

          <div className="flex flex-col gap-2 border-t border-white/10 pt-3 font-mono text-xs">
            <div className="text-cyan-300 tabular-nums">
              round((0.70 × {expElo}) + (0.30 × {genElo})) = {arenaAverage} ELO
            </div>
            <div
              className={`inline-flex w-fit items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-semibold ${
                arenaAverage >= 1600
                  ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                  : 'border-white/15 bg-white/5 text-slate-300'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {arenaAverage >= 1600
                  ? 'Unlocked: 1600+ Arithmo Forge Problemsetting (with 6 clean matches)'
                  : `${1600 - arenaAverage} Arena ELO remaining to reach 1600+ Strategist Forge gate`}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 5 ARENA MODULES (2 PAIRED SUB-SECTIONS PER ARENA = 10 BLOCKS TOTAL) */}
      <div className="flex flex-col gap-10">
        {visibleArenas.map((arena, arenaIdx) => {
          const sectionNumber = Number(arena.num);
          const isCopied = copiedKey === arena.key;

          return (
            <article
              key={arena.key}
              id={`arena-module-${arena.num}`}
              className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200 bg-slate-50/55 p-5 sm:p-7"
            >
              {/* Module Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
                    MODULE {arena.num} · {arena.generalTrack} + {arena.expertTrack} → {arena.arenaTrack}
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#0F172A]">
                    {arena.name}
                  </h3>
                </div>
                <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-mono text-xs font-semibold text-[#4F46E5]">
                  12 Canonical Ranks · Initial Seed 60
                </span>
              </div>

              {/* SUB-SECTION A: FORMULA & RATING MECHANICS CARD */}
              <div className="flex flex-col gap-4 rounded-xl border border-slate-800 bg-[#0B1120] p-5 text-white shadow-md">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                    SUB-SECTION {sectionNumber}A · FORMULA &amp; RATING MECHANICS
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyFormula(arena.key, arena.formulaText)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                      isCopied
                        ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-300'
                        : 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300 hover:border-cyan-300 hover:text-white'
                    }`}
                  >
                    {isCopied ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{isCopied ? 'Copied Formula' : 'Copy Formula'}</span>
                  </button>
                </div>

                <div className="rounded-lg border border-cyan-500/35 bg-[#111827] px-4 py-3 font-mono text-sm sm:text-base font-bold text-cyan-300">
                  {arena.formulaText}
                </div>

                <p className="text-sm leading-relaxed text-slate-300">{arena.mechanicsSummary}</p>

                <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3 font-mono text-xs text-amber-300">
                  <span>Expectation Anchor:</span>
                  <span className="text-slate-200">{arena.expectationNote}</span>
                </div>
              </div>

              {/* SUB-SECTION B: DETAILED 12-TIER RANK BREAKDOWN */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
                    SUB-SECTION {sectionNumber}B · DETAILED 12-TIER RANK BREAKDOWN ({arena.shortLabel})
                  </span>
                  <span className="font-mono text-xs text-[#475569]">
                    Bands: 0–499 → 3000+ · Highlighted Forge Gate at 1600–1799
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {arena.tiers.map((tier, tIdx) => {
                    const styles = getTierCardStyles(tier.tone, tier.isForgeGate);
                    const isGold = tier.tone === 'gold';
                    return (
                      <div
                        key={`${arena.key}-${tier.band}`}
                        className={`flex flex-col justify-between gap-3 rounded-xl border p-4 transition-colors ${styles.card}`}
                      >
                        <div className="flex flex-col gap-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-xs font-bold tabular-nums ${styles.band}`}
                            >
                              {isGold && <Crown className="h-3 w-3" aria-hidden="true" />}
                              {tier.band} ELO
                            </span>
                            <span
                              className={`font-mono text-[11px] font-semibold ${
                                isGold ? 'text-slate-300' : 'text-slate-500'
                              }`}
                            >
                              Tier {String(tIdx + 1).padStart(2, '0')} / 12
                            </span>
                          </div>

                          <h4 className={`font-display text-base font-bold ${styles.title}`}>
                            {tier.title}
                          </h4>

                          {tier.isForgeGate && (
                            <span className="inline-flex w-fit items-center gap-1 rounded-md border border-emerald-400 bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-[#059669]">
                              <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
                              <span>1600+ Arithmo Forge Problemsetting Gate</span>
                            </span>
                          )}

                          <p
                            className={`text-xs leading-relaxed ${
                              isGold ? 'text-slate-200' : 'text-[#475569]'
                            }`}
                          >
                            {tier.meaning}
                          </p>
                        </div>

                        <div
                          className={`border-t pt-2.5 font-mono text-[11px] leading-snug ${
                            isGold
                              ? 'border-white/15 text-cyan-300'
                              : tier.isForgeGate
                                ? 'border-emerald-200 text-[#059669] font-semibold'
                                : 'border-slate-100 text-[#0284C7]'
                          }`}
                        >
                          {tier.milestone}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {arenaIdx < visibleArenas.length - 1 && (
                <div className="sr-only" aria-hidden="true">
                  End of {arena.name}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
