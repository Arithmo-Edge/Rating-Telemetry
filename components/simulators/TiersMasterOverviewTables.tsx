'use client';

import React from 'react';
import { ArrowDownRight, Crown, ShieldCheck, Sparkles } from 'lucide-react';
import {
  CORE_ARENA_RANK_BANDS,
  MACRO_MERIT_OVERVIEW_ROWS,
} from '@/data/telemetry-registry';
import type { RankTierVisualTone } from '@/types/telemetry';
import { FormulaBox } from '@/components/ui/FormulaBox';
import { SectionHeading } from '@/components/ui/SectionHeading';

function getTonePillClass(tone: RankTierVisualTone): string {
  switch (tone) {
    case 'slate':
      return 'border-slate-300 bg-slate-100 text-slate-700';
    case 'cyan':
      return 'border-sky-300 bg-sky-50 text-[#0284C7]';
    case 'indigo':
      return 'border-indigo-300 bg-indigo-50 text-[#4F46E5]';
    case 'emerald':
      return 'border-emerald-300 bg-emerald-50 text-[#059669]';
    case 'violet':
      return 'border-violet-300 bg-violet-50 text-violet-700';
    case 'gold':
      return 'border-amber-400 bg-amber-50 text-amber-800';
  }
}

function getMacroAccentBadge(
  accent: 'cyan' | 'indigo' | 'emerald' | 'amber' | 'violet',
): string {
  switch (accent) {
    case 'emerald':
      return 'border-emerald-300 bg-emerald-50 text-[#059669]';
    case 'amber':
      return 'border-amber-300 bg-amber-50 text-amber-800';
    case 'indigo':
      return 'border-indigo-300 bg-indigo-50 text-[#4F46E5]';
    case 'violet':
      return 'border-violet-300 bg-violet-50 text-violet-700';
    default:
      return 'border-sky-300 bg-sky-50 text-[#0284C7]';
  }
}

export function TiersMasterOverviewTables() {
  return (
    <div className="flex flex-col gap-10">
      {/* MASTER OVERVIEW TABLE 1: 60 CORE OLYMPIAD ARENA TITLES */}
      <section
        id="master-core-overview"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <SectionHeading
          id="master-core-overview"
          title="Master Overview Table 1 · 60 Core Olympiad Arena Titles (Tracks #01–#15 → #11–#15)"
          lead="All 60 domain-isolated rank titles across 12 canonical rating bands (0–499 through 3000+). Under the Strict No-Mixed policy, every arena rank advances solely from its own 70% Expert / 30% General weighted Arena ELO."
        />

        {/* Prominent Callout Banner Explaining Exact Arena Formula */}
        <div className="flex flex-col gap-4 rounded-xl border border-sky-200 bg-gradient-to-br from-sky-50/90 via-white to-indigo-50/70 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              CANONICAL WEIGHTED (70/30) ARENA GOVERNANCE FORMULA
            </span>
            <span className="rounded-full border border-emerald-300 bg-emerald-50 px-3 py-0.5 font-mono text-[11px] font-semibold text-[#059669]">
              60 Arena Tiers · 12 Bands × 5 Arenas (100 Canonical Total w/ 40 Non-Arena)
            </span>
          </div>
          <FormulaBox
            formula="Arena Weighted (70/30) ELO = Math.round((0.70 × Expert ELO) + (0.30 × General ELO))"
            copyLabel="Copied to clipboard"
            accent="cyan"
          />
          <p className="text-sm leading-relaxed text-[#475569]">
            At account initialization, every General track (#01–#05) starts at{' '}
            <strong className="font-mono text-[#0284C7]">200</strong> and every Expert track
            (#06–#10) starts at <strong className="font-mono text-[#4F46E5]">0</strong>, placing
            all five Weighted (70/30) Arena ELO tracks (#11–#15) at{' '}
            <strong className="font-mono text-[#059669]">round(0.70 × 0 + 0.30 × 200) = 60</strong> inside the{' '}
            <strong className="text-[#0F172A]">0–499 Initiate Band</strong>. All 20 tracks are
            non-monotonic; crossing{' '}
            <strong className="font-mono text-[#059669]">1600–1799</strong> unlocks{' '}
            <strong className="text-[#059669]">
              1600+ Arithmo Forge Problemsetting with 6 consecutive clean matches
            </strong>
            .
          </p>
        </div>

        {/* Desktop Table & Mobile Vertical Stacked Cards */}
        <div className="w-full md:overflow-x-auto lg:overflow-visible md:rounded-xl md:border md:border-slate-200 md:bg-white md:shadow-sm">
          <table className="telemetry-table block md:table w-full md:min-w-[860px] lg:min-w-full border-separate border-spacing-0 text-left text-sm">
            <thead className="hidden md:table-header-group md:sticky md:top-16 z-20 bg-[#0B1120] text-white">
              <tr className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-100">
                <th className="border-b border-slate-700 bg-[#0B1120] px-3.5 py-3.5 whitespace-nowrap rounded-tl-xl">
                  Rating Band
                </th>
                <th className="border-b border-slate-700 bg-[#0B1120] px-3.5 py-3.5 whitespace-nowrap">
                  #11 Number Theory
                </th>
                <th className="border-b border-slate-700 bg-[#0B1120] px-3.5 py-3.5 whitespace-nowrap">
                  #12 Algebra
                </th>
                <th className="border-b border-slate-700 bg-[#0B1120] px-3.5 py-3.5 whitespace-nowrap">
                  #13 Geometry
                </th>
                <th className="border-b border-slate-700 bg-[#0B1120] px-3.5 py-3.5 whitespace-nowrap">
                  #14 Combinatorics
                </th>
                <th className="border-b border-slate-700 bg-[#0B1120] px-3.5 py-3.5 whitespace-nowrap">
                  #15 Mixed Olympiad
                </th>
                <th className="border-b border-slate-700 bg-[#0B1120] px-3.5 py-3.5 min-w-[200px] rounded-tr-xl">
                  Significance &amp; Gate
                </th>
              </tr>
            </thead>
            <tbody className="block md:table-row-group">
              {CORE_ARENA_RANK_BANDS.map((row, idx) => {
                const isForgeBand = Boolean(row.gateNote);
                const isSingularity = row.band === '3000+';
                const rowBg = isForgeBand
                  ? 'md:bg-emerald-50/45 md:hover:bg-emerald-50/80'
                  : isSingularity
                    ? 'md:bg-amber-50/45 md:hover:bg-amber-50/80'
                    : idx % 2 === 1
                      ? 'md:bg-slate-50/55 md:hover:bg-sky-50/50'
                      : 'md:bg-white md:hover:bg-sky-50/50';

                return (
                  <tr
                    key={row.band}
                    className={`block md:table-row rounded-xl border border-slate-200/90 bg-white p-4 mb-3.5 shadow-sm md:rounded-none md:border-0 md:p-0 md:mb-0 md:shadow-none transition-colors ${rowBg}`}
                  >
                    {/* Mobile Card View (< 768px) */}
                    <td colSpan={7} className="block md:hidden border-0 p-0">
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-bold tabular-nums ${getTonePillClass(
                              row.tone,
                            )}`}
                          >
                            {isSingularity && <Crown className="h-3.5 w-3.5" aria-hidden="true" />}
                            {row.band} ELO
                          </span>
                          {row.gateNote && (
                            <span className="inline-flex items-center rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#059669]">
                              1600+ Forge Gate
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-1 gap-2 rounded-lg border border-slate-200 bg-slate-50/80 p-3 text-xs">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono font-semibold text-[#0284C7]">#11 NT</span>
                            <span className="font-semibold text-[#0F172A] text-right">{row.nt}</span>
                          </div>
                          <div className="flex items-center justify-between gap-2 border-t border-slate-200/70 pt-1.5">
                            <span className="font-mono font-semibold text-[#4F46E5]">#12 Algebra</span>
                            <span className="font-semibold text-[#0F172A] text-right">{row.alg}</span>
                          </div>
                          <div className="flex items-center justify-between gap-2 border-t border-slate-200/70 pt-1.5">
                            <span className="font-mono font-semibold text-[#059669]">#13 Geometry</span>
                            <span className="font-semibold text-[#0F172A] text-right">{row.geo}</span>
                          </div>
                          <div className="flex items-center justify-between gap-2 border-t border-slate-200/70 pt-1.5">
                            <span className="font-mono font-semibold text-[#D97706]">#14 Comb</span>
                            <span className="font-semibold text-[#0F172A] text-right">{row.comb}</span>
                          </div>
                          <div className="flex items-center justify-between gap-2 border-t border-slate-200/70 pt-1.5">
                            <span className="font-mono font-semibold text-violet-700">#15 Mixed</span>
                            <span className="font-semibold text-[#0F172A] text-right">{row.mixed}</span>
                          </div>
                        </div>

                        <p className="text-xs leading-relaxed text-[#475569]">
                          {row.gateNote ? `${row.gateNote}. ` : ''}
                          {row.significance}
                        </p>
                      </div>
                    </td>

                    {/* Desktop Cells (>= 768px) */}
                    <td className="hidden md:table-cell border-b border-slate-100 px-3.5 py-3.5 align-top whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-xs font-bold tabular-nums ${getTonePillClass(
                          row.tone,
                        )}`}
                      >
                        {isSingularity && <Crown className="h-3 w-3" aria-hidden="true" />}
                        {row.band}
                      </span>
                    </td>
                    <td className="hidden md:table-cell border-b border-slate-100 px-3.5 py-3.5 align-top font-semibold text-[#0F172A]">
                      {row.nt}
                    </td>
                    <td className="hidden md:table-cell border-b border-slate-100 px-3.5 py-3.5 align-top font-semibold text-[#0F172A]">
                      {row.alg}
                    </td>
                    <td className="hidden md:table-cell border-b border-slate-100 px-3.5 py-3.5 align-top font-semibold text-[#0F172A]">
                      {row.geo}
                    </td>
                    <td className="hidden md:table-cell border-b border-slate-100 px-3.5 py-3.5 align-top font-semibold text-[#0F172A]">
                      {row.comb}
                    </td>
                    <td className="hidden md:table-cell border-b border-slate-100 px-3.5 py-3.5 align-top font-semibold text-[#0F172A]">
                      {row.mixed}
                    </td>
                    <td className="hidden md:table-cell border-b border-slate-100 px-3.5 py-3.5 align-top text-xs leading-relaxed text-[#475569]">
                      {row.gateNote && (
                        <div className="mb-1 inline-flex items-center gap-1 rounded border border-emerald-300 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#059669]">
                          <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>{row.gateNote}</span>
                        </div>
                      )}
                      <div>{row.significance}</div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* MASTER OVERVIEW TABLE 2: MACRO, MERIT & INSTITUTIONAL RANKS (TRACKS #16–#20) */}
      <section
        id="macro-merit-overview"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <SectionHeading
          id="macro-merit-overview"
          title="Master Overview Table 2 · Macro, Merit & Institutional Ranks (Tracks #16–#20)"
          lead="Unified comparison across Track #16 (10 Tiers), Track #17 (8 Tiers), Track #18 (7 Tiers), Track #19 HQ Merit (5 Officer Tiers), and Track #20 Dual-Layer Academy (3 Institutional Divisions + 7 Member Ranks)."
        />

        <div className="w-full md:overflow-x-auto lg:overflow-visible md:rounded-xl md:border md:border-slate-200 md:bg-white md:shadow-sm">
          <table className="telemetry-table block md:table w-full md:min-w-[800px] lg:min-w-full border-separate border-spacing-0 text-left text-sm">
            <thead className="hidden md:table-header-group md:sticky md:top-16 z-20 bg-[#0B1120] text-white">
              <tr className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-100">
                <th className="border-b border-slate-700 bg-[#0B1120] px-4 py-3.5 whitespace-nowrap rounded-tl-xl">
                  Track &amp; Domain
                </th>
                <th className="border-b border-slate-700 bg-[#0B1120] px-4 py-3.5 whitespace-nowrap">
                  Tier Count
                </th>
                <th className="border-b border-slate-700 bg-[#0B1120] px-4 py-3.5 whitespace-nowrap">
                  Rating Span
                </th>
                <th className="border-b border-slate-700 bg-[#0B1120] px-4 py-3.5 min-w-[230px]">
                  Formula, Seed &amp; Cross-Feeds
                </th>
                <th className="border-b border-slate-700 bg-[#0B1120] px-4 py-3.5 min-w-[230px]">
                  Canonical Rank Span &amp; Gates
                </th>
                <th className="border-b border-slate-700 bg-[#0B1120] px-4 py-3.5 text-right whitespace-nowrap rounded-tr-xl">
                  Inspect
                </th>
              </tr>
            </thead>
            <tbody className="block md:table-row-group">
              {MACRO_MERIT_OVERVIEW_ROWS.map((item, idx) => (
                <tr
                  key={item.trackLabel}
                  className={`block md:table-row rounded-xl border border-slate-200/90 bg-white p-4 mb-3.5 shadow-sm md:rounded-none md:border-0 md:p-0 md:mb-0 md:shadow-none transition-colors ${
                    idx % 2 === 1 ? 'md:bg-slate-50/55 md:hover:bg-sky-50/50' : 'md:bg-white md:hover:bg-sky-50/50'
                  }`}
                >
                  {/* Mobile Vertical Stacked Card (< 768px) */}
                  <td colSpan={6} className="block md:hidden border-0 p-0">
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center rounded-md border px-2.5 py-0.5 font-mono text-xs font-bold ${getMacroAccentBadge(
                            item.accent,
                          )}`}
                        >
                          {item.trackLabel}
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#0F172A] tabular-nums">
                          {item.tierCountLabel} · {item.rangeLabel}
                        </span>
                      </div>

                      <div>
                        <div className="font-display text-base font-bold text-[#0F172A]">
                          {item.trackTitle}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                          {item.keyHighlights}
                        </p>
                      </div>

                      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-xs leading-relaxed text-[#0F172A]">
                        {item.formulaAndSeed}
                      </div>

                      <a
                        href={`#${item.anchorId}`}
                        className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 font-mono text-xs font-semibold text-[#0284C7] transition-colors hover:bg-[#0284C7] hover:text-white"
                      >
                        <span>Jump to {item.trackLabel} Tiers</span>
                        <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </td>

                  {/* Desktop Table Cells (>= 768px) */}
                  <td className="hidden md:table-cell border-b border-slate-100 px-4 py-4 align-top">
                    <div className="flex flex-col gap-1">
                      <span
                        className={`inline-flex w-fit items-center rounded-md border px-2 py-0.5 font-mono text-xs font-bold ${getMacroAccentBadge(
                          item.accent,
                        )}`}
                      >
                        {item.trackLabel}
                      </span>
                      <span className="font-display text-sm font-bold text-[#0F172A]">
                        {item.trackTitle}
                      </span>
                    </div>
                  </td>
                  <td className="hidden md:table-cell border-b border-slate-100 px-4 py-4 align-top font-mono text-xs font-semibold text-[#0F172A] whitespace-nowrap">
                    {item.tierCountLabel}
                  </td>
                  <td className="hidden md:table-cell border-b border-slate-100 px-4 py-4 align-top font-mono text-xs font-semibold text-[#0284C7] whitespace-nowrap tabular-nums">
                    {item.rangeLabel}
                  </td>
                  <td className="hidden md:table-cell border-b border-slate-100 px-4 py-4 align-top font-mono text-xs leading-relaxed text-[#0F172A]">
                    {item.formulaAndSeed}
                  </td>
                  <td className="hidden md:table-cell border-b border-slate-100 px-4 py-4 align-top text-xs leading-relaxed text-[#475569]">
                    {item.keyHighlights}
                  </td>
                  <td className="hidden md:table-cell border-b border-slate-100 px-4 py-4 align-top text-right whitespace-nowrap">
                    <a
                      href={`#${item.anchorId}`}
                      className="inline-flex items-center gap-1 rounded-md border border-sky-200 bg-sky-50 px-2.5 py-1.5 font-mono text-xs font-semibold text-[#0284C7] transition-colors hover:bg-[#0284C7] hover:text-white"
                    >
                      <span>View Tiers</span>
                      <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
