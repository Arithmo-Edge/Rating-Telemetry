'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  CORE_FIVE_DOMAINS,
  SEGMENT_RATING_CAPS,
  TWENTY_ELO_TRACKS,
  computeWeightedArenaElo,
  resolveCoreArenaRankBand,
  resolveDivision,
} from '@/data/telemetry-registry';
import type { SegmentRatingCap } from '@/types/telemetry';
import { getCategoryBadgeClass } from '@/components/simulators/TaxonomyMatrixTable';
import { TelemetrySlider } from '@/components/ui/TelemetrySlider';
import { FormulaBox } from '@/components/ui/FormulaBox';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CardSparkVisual, TelemetrySectionBanner } from '@/components/ui/TelemetryVisuals';

function formatSegmentText(seg: SegmentRatingCap, elo: number) {
  if (!seg.nextSegment || seg.nextThreshold === null) {
    return `${seg.name} (${seg.capLabel})`;
  }
  const needed = seg.nextThreshold - elo;
  return `${seg.name} (${seg.capLabel}) · +${needed} to ${seg.nextSegment}`;
}

const EXPECTATION_VARIABLES = [
  {
    id: 'specific',
    label: 'Specific Arena ELO',
    accent: 'border-[#0284C7] bg-sky-50 text-[#0284C7]',
    description:
      'Isolates your domain track rating (#11–#14) so Number Theory strength never inflates Geometry or Combinatorics pre-match expectation.',
  },
  {
    id: 'allrounder',
    label: 'Overall All-Rounder ELO',
    accent: 'border-[#059669] bg-emerald-50 text-[#059669]',
    description:
      'Supplies global macro context (Track #16, Seed 240.00) via 5-Arena RMS above 60 plus 0.075 × (Championship + Active Member Academy) to calibrate cross-tier pairings.',
  },
  {
    id: 'championship',
    label: 'Championship ELO',
    accent: 'border-[#D97706] bg-amber-50 text-[#D97706]',
    description:
      'Used strictly in #05 Mixed Mathematical Olympiad simulations (Track #17) to reflect high-stakes national & Sunday Mega endurance.',
  },
  {
    id: 'form6',
    label: 'Last 6 Contests Form',
    accent: 'border-[#4F46E5] bg-indigo-50 text-[#4F46E5]',
    description:
      'Rolling momentum window over your 6 most recent rated contests so rapid improvement or rust adjusts expected match probability immediately.',
  },
] as const;

const VOLATILITY_STEPS = [
  { contest: '#1', kPct: 100 },
  { contest: '#2', kPct: 84 },
  { contest: '#3', kPct: 68 },
  { contest: '#4', kPct: 52 },
  { contest: '#5', kPct: 38 },
  { contest: '#6', kPct: 26 },
];

export function CoreArenasWorkspace() {
  const [selectedKey, setSelectedKey] = useState<string>('number-theory');
  const [genElo, setGenElo] = useState<number>(200);
  const [expElo, setExpElo] = useState<number>(0);
  const [activeVarId, setActiveVarId] = useState<string>('specific');

  const coreTracks = useMemo(() => TWENTY_ELO_TRACKS.filter((t) => t.id <= 15), []);
  const domain = useMemo(
    () => CORE_FIVE_DOMAINS.find((d) => d.key === selectedKey) || CORE_FIVE_DOMAINS[0],
    [selectedKey],
  );

  const arenaAvg = computeWeightedArenaElo(genElo, expElo);
  const genSeg = resolveDivision(genElo, SEGMENT_RATING_CAPS);
  const expSeg = resolveDivision(expElo, SEGMENT_RATING_CAPS);
  const arenaSeg = resolveDivision(arenaAvg, SEGMENT_RATING_CAPS);
  const arenaBand = resolveCoreArenaRankBand(arenaAvg);
  const earnedArenaTitle =
    selectedKey === 'number-theory'
      ? arenaBand.nt
      : selectedKey === 'algebra'
        ? arenaBand.alg
        : selectedKey === 'geometry'
          ? arenaBand.geo
          : selectedKey === 'combinatorics'
            ? arenaBand.comb
            : arenaBand.mixed;

  const activeVar =
    EXPECTATION_VARIABLES.find((v) => v.id === activeVarId) || EXPECTATION_VARIABLES[0];

  const getTierColors = (name: SegmentRatingCap['name']) => {
    switch (name) {
      case 'Initiate':
        return {
          border: 'border-slate-400',
          badge: 'bg-slate-100 text-slate-800 border-slate-300',
          text: 'text-slate-700',
        };
      case 'Contender':
        return {
          border: 'border-[#0284C7]',
          badge: 'bg-sky-50 text-sky-800 border-sky-300',
          text: 'text-[#0284C7]',
        };
      case 'Advanced':
        return {
          border: 'border-[#4F46E5]',
          badge: 'bg-indigo-50 text-indigo-800 border-indigo-300',
          text: 'text-[#4F46E5]',
        };
      case 'Finalist':
        return {
          border: 'border-[#D97706]',
          badge: 'bg-amber-50 text-amber-800 border-amber-300',
          text: 'text-[#D97706]',
        };
    }
  };

  return (
    <>
      {/* 3. INTERACTIVE 15-TRACK MATRIX & ARENA ELO SIMULATOR */}
      <section
        id="arena-simulator"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="core-arenas"
          eyebrow="SECTION 03 · TRACKS #01–#15 SIMULATOR"
          caption="Interactive 15-Track Matrix & Weighted 70/30 Arena ELO Calculator"
        />
        <SectionHeading
          id="arena-simulator"
          title="Interactive 15-Track Matrix & Arena ELO Simulator"
          lead="Select any of the 5 Arenas (#01 to #05), enter or slide hypothetical General ELO (default 200) and Expert ELO (default 0), and compute live Weighted (70/30) Arena ELO using round((0.70 × Expert ELO) + (0.30 × General ELO)) alongside independent Segment Rating Caps."
        />

        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setGenElo(200);
                setExpElo(0);
              }}
              className="min-h-[38px] max-[480px]:w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-sky-400 hover:bg-sky-50 hover:text-sky-800 cursor-pointer whitespace-nowrap"
            >
              Reset Defaults (200 / 0)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-slate-50/70 p-5">
              <div className="flex flex-col gap-2">
                <label htmlFor="sim-arena-select" className="text-sm font-semibold text-[#0F172A]">
                  Select Canonical Arena (#01 to #05)
                </label>
                <select
                  id="sim-arena-select"
                  value={selectedKey}
                  onChange={(e) => setSelectedKey(e.target.value)}
                  className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-[#0F172A] focus:border-[#0284C7] focus:outline-none cursor-pointer"
                >
                  {CORE_FIVE_DOMAINS.map((d) => (
                    <option key={d.key} value={d.key}>
                      #{d.num} {d.name} (General {d.generalTrackNum} / Expert {d.expertTrackNum} /
                      Arena {d.arenaTrackNum})
                    </option>
                  ))}
                </select>
              </div>

              <TelemetrySlider
                id="sim-gen-num"
                label={`General ELO (Track ${domain.generalTrackNum} · Default 200)`}
                value={genElo}
                min={0}
                max={3200}
                maxInput={5000}
                step={10}
                badgeText={genSeg.name}
                valueAccentClass="text-[#0284C7]"
                onChange={setGenElo}
              />

              <TelemetrySlider
                id="sim-exp-num"
                label={`Expert ELO (Track ${domain.expertTrackNum} · Default 0)`}
                value={expElo}
                min={0}
                max={3200}
                maxInput={5000}
                step={10}
                badgeText={expSeg.name}
                valueAccentClass="text-[#4F46E5]"
                onChange={setExpElo}
              />
            </div>

            <div className="sticky-output-tablet flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
                  TRACK {domain.arenaTrackNum} · #{domain.num} {domain.name.toUpperCase()} ARENA ELO
                </div>
                <CardSparkVisual variant="spark" accent="emerald" />
              </div>
              <div className="font-mono text-4xl font-bold text-[#059669] tabular-nums">
                {arenaAvg}
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 font-mono text-sm font-semibold text-emerald-800 tabular-nums">
                round((0.70 × {expElo}) + (0.30 × {genElo})) = {arenaAvg}
              </div>

              <div className="flex flex-col gap-2 border-t border-slate-200 pt-3 font-mono text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[#475569]">Mapped Track IDs:</span>
                  <strong className="text-[#0284C7]">
                    General {domain.generalTrackNum} · Expert {domain.expertTrackNum} · Arena{' '}
                    {domain.arenaTrackNum}
                  </strong>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[#475569]">General Segment:</span>
                  <strong className="text-[#0284C7]">{formatSegmentText(genSeg, genElo)}</strong>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[#475569]">Expert Segment:</span>
                  <strong className="text-[#4F46E5]">{formatSegmentText(expSeg, expElo)}</strong>
                </div>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-indigo-200 bg-indigo-50/70 px-3 py-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[#475569]">Arena Rank ({arenaBand.band}):</span>
                    <strong className="text-[#4F46E5]">{earnedArenaTitle}</strong>
                  </div>
                  <Link
                    href="/tiers-and-ranks#core-arenas-ranks"
                    className="font-mono text-xs font-semibold text-[#0284C7] hover:underline whitespace-nowrap"
                  >
                    View Full 100-Rank Matrix →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 15-Track Matrix Table (Responsive Vertical Cards <768px) */}
          <div className="w-full md:overflow-x-auto lg:overflow-visible md:rounded-xl md:border md:border-slate-200 md:bg-white md:shadow-sm">
            <table className="telemetry-table block md:table w-full md:min-w-[760px] lg:min-w-full border-separate border-spacing-0 text-left text-sm">
              <thead className="hidden md:table-header-group lg:sticky lg:top-16 z-20 bg-slate-900 text-white">
                <tr className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-100">
                  <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 whitespace-nowrap rounded-tl-xl">
                    Track ID
                  </th>
                  <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 whitespace-nowrap">
                    Arena
                  </th>
                  <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 whitespace-nowrap">
                    Tier Layer
                  </th>
                  <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 text-right whitespace-nowrap">
                    Starting ELO
                  </th>
                  <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 min-w-[300px] rounded-tr-xl">
                    Canonical Formula / Trigger Specification
                  </th>
                </tr>
              </thead>
              <tbody className="block md:table-row-group">
                {coreTracks.map((t) => (
                  <tr
                    key={t.code}
                    className="block md:table-row rounded-xl border border-slate-200/90 bg-white p-4 mb-3.5 shadow-sm transition-colors hover:bg-sky-50/70 md:rounded-none md:border-0 md:p-0 md:mb-0 md:shadow-none"
                  >
                    {/* Mobile Vertical Card (<768px) */}
                    <td colSpan={5} className="block md:hidden border-0 p-0">
                      <div className="flex flex-col gap-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono text-xs font-bold text-[#0284C7]">
                              #{String(t.id).padStart(2, '0')} ({t.code})
                            </span>
                            <span
                              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${getCategoryBadgeClass(
                                t.category,
                              )}`}
                            >
                              {t.category}
                            </span>
                          </div>
                          <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-xs font-bold text-[#0F172A] tabular-nums">
                            Seed: {t.startSeed}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <strong className="font-display text-base font-bold text-[#0F172A]">
                            {t.name}
                          </strong>
                          <span className="text-xs text-[#475569]">
                            {t.domain}
                            {t.rolloutTag ? ` · ${t.rolloutTag}` : ''}
                          </span>
                        </div>
                        <div className="rounded-lg border border-slate-200/80 bg-slate-50 p-3 font-mono text-xs leading-relaxed text-[#475569]">
                          {t.formula}
                        </div>
                      </div>
                    </td>

                    {/* Desktop Cells (>=768px) */}
                    <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 font-mono text-xs font-bold text-[#0284C7] whitespace-nowrap">
                      #{String(t.id).padStart(2, '0')} ({t.code})
                    </td>
                    <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 font-semibold text-[#0F172A] whitespace-nowrap">
                      <div>{t.domain}</div>
                      {t.rolloutTag && (
                        <div className="font-mono text-[10px] font-medium text-[#0284C7]">
                          {t.rolloutTag}
                        </div>
                      )}
                    </td>
                    <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${getCategoryBadgeClass(
                          t.category,
                        )}`}
                      >
                        {t.category}
                      </span>
                    </td>
                    <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 text-right font-mono text-xs font-bold text-[#0F172A] tabular-nums whitespace-nowrap">
                      {t.startSeed}
                    </td>
                    <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 font-mono text-xs text-[#475569]">
                      {t.formula}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. DYNAMIC SYSTEM EXPECTATION & SEGMENT AUTO-PROMOTION */}
      <section
        id="expectation-and-promotion"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="expectation"
          eyebrow="SECTION 04 · PROBABILITY & PROMOTION ENGINE"
          caption="Dynamic System Expectation & Segment Auto-Promotion"
        />
        <SectionHeading
          id="expectation-and-promotion"
          title="Dynamic System Expectation & Segment Auto-Promotion"
          lead="Before every rated match, Arithmo-Edge evaluates a distinct Expectation Function tailored to single-domain vs mixed contests, paired with provisional volatility and automatic segment promotion."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
                SINGLE-DOMAIN ARENAS (#01 NT, #02 ALGEBRA, #03 GEOMETRY, #04 COMBINATORICS)
              </div>
              <CardSparkVisual variant="orbit" accent="cyan" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              Single-Domain Expectation Function
            </h3>
            <FormulaBox
              formula="Expectation = f(Specific Arena ELO, Overall All-Rounder ELO, Last 6 Contests Form)"
              copyLabel="Copied to clipboard"
              accent="cyan"
            />
            <p className="text-sm leading-relaxed text-[#475569]">
              Calculated before every single-domain rated contest, duel, or Shadow Bot match across
              #01 Number Theory, #02 Algebra, #03 Geometry, and #04 Combinatorics &amp; Permutation.
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#D97706]">
                MIXED ARENA (#05 MIXED MATHEMATICAL OLYMPIAD)
              </div>
              <CardSparkVisual variant="orbit" accent="amber" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              Mixed Olympiad Expectation Function
            </h3>
            <FormulaBox
              formula="Expectation = f(Overall All-Rounder ELO, Championship ELO, Last 6 Contests Form)"
              copyLabel="Copied to clipboard"
              accent="amber"
            />
            <p className="text-sm leading-relaxed text-[#475569]">
              Calculated before every #05 Mixed Mathematical Olympiad simulation, incorporating
              Championship ELO alongside Overall All-Rounder ELO and Last 6 Contests Form.
            </p>
          </div>
        </div>

        {/* Interactive Formula Variable Inspector (Tap & Hover friendly) */}
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
              INTERACTIVE FORMULA VARIABLE INSPECTOR
            </div>
            <span className="font-mono text-[11px] text-[#475569]">
              Tap or hover any variable to inspect blending role
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {EXPECTATION_VARIABLES.map((v) => {
              const isSelected = activeVar.id === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setActiveVarId(v.id)}
                  onMouseEnter={() => setActiveVarId(v.id)}
                  aria-pressed={isSelected}
                  className={`rounded-full border px-3 py-1.5 font-mono text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? `${v.accent} shadow-xs`
                      : 'border-slate-200 bg-white text-slate-700 hover:border-sky-400 hover:text-sky-800'
                  }`}
                >
                  {v.label}
                </button>
              );
            })}
          </div>
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-[#0F172A]">
            <strong className="font-mono text-xs uppercase tracking-wider text-[#0284C7]">
              {activeVar.label}:{' '}
            </strong>
            <span className="text-[#475569]">{activeVar.description}</span>
          </div>
        </div>

        {/* Volatility Decay Visual + 4-Tier Visual Segment Promotion Ladder */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <div className="flex flex-col gap-3">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#D97706]">
                PROVISIONAL BOOST · ANTI-SMURFING PROTECTED
              </div>
              <div className="font-mono text-2xl font-bold text-[#D97706]">
                First 3–4 Contests
              </div>
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                Rapid Convergence to True Skill
              </h3>
              <p className="text-sm leading-relaxed text-[#475569]">
                Codeforces-style provisional boost applies during a solver&apos;s first 3–4 rated
                contests with strict anti-smurfing protections before settling into standard deltas.
              </p>
            </div>

            <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between font-mono text-[11px] text-[#475569]">
                <span>PROVISIONAL → STANDARD K DECAY</span>
                <span className="font-semibold text-[#D97706]">Contests #1–#4 → Standard</span>
              </div>
              <div className="grid grid-cols-6 items-end gap-2 h-24 pt-2">
                {VOLATILITY_STEPS.map((st, idx) => (
                  <div key={st.contest} className="flex h-full flex-col items-center justify-end gap-1">
                    <div
                      className={`w-full rounded-t-md transition-all ${
                        idx < 2
                          ? 'bg-gradient-to-t from-amber-500 to-amber-300'
                          : idx < 4
                            ? 'bg-gradient-to-t from-sky-600 to-sky-400'
                            : 'bg-gradient-to-t from-emerald-600 to-emerald-400'
                      }`}
                      style={{ height: `${Math.max(18, st.kPct * 0.72)}%` }}
                    />
                    <span className="font-mono text-[10px] font-semibold text-[#475569]">
                      {st.contest}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-500">
                <span>Provisional boost (#1–#4)</span>
                <span>Standard delta from #5+</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
                SEGMENT RATING CAPS (GENERAL MODE &amp; EXPERT MODE INDEPENDENTLY)
              </div>
              <span className="font-mono text-[11px] font-semibold text-[#059669] tabular-nums">
                Weighted (70/30): {arenaAvg} ({arenaSeg.name})
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              Automatic Segment Promotion
            </h3>

            <div className="flex flex-col gap-2.5">
              {SEGMENT_RATING_CAPS.map((s) => {
                const colors = getTierColors(s.name);
                const genHere = genSeg.name === s.name;
                const expHere = expSeg.name === s.name;
                const isActive = genHere || expHere;
                return (
                  <div
                    key={s.name}
                    className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 transition-all ${
                      isActive
                        ? `${colors.border} bg-white shadow-sm`
                        : 'border-slate-200 bg-white/70'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold ${colors.badge}`}
                      >
                        {s.name}
                      </span>
                      {genHere && (
                        <span className="rounded bg-sky-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-sky-800">
                          Gen: {genElo}
                        </span>
                      )}
                      {expHere && (
                        <span className="rounded bg-indigo-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-indigo-800">
                          Exp: {expElo}
                        </span>
                      )}
                    </div>
                    <span className={`font-mono text-xs font-bold tabular-nums ${colors.text}`}>
                      {s.capLabel}
                    </span>
                  </div>
                );
              })}
            </div>

            <p className="pt-1 text-sm leading-relaxed text-[#475569]">
              Applies independently to both General Mode and Expert Mode. Exceeding a segment&apos;s
              cap automatically promotes the solver to the next higher segment starting from the
              very next contest.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
