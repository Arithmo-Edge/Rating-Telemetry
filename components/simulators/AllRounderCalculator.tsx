'use client';

import React, { useMemo, useState } from 'react';
import { Trophy } from 'lucide-react';
import {
  ALL_ROUNDER_ARENA_INPUTS,
  computeAllRounderComposite,
} from '@/data/telemetry-registry';
import { FormulaBox } from '@/components/ui/FormulaBox';
import { TelemetrySlider } from '@/components/ui/TelemetrySlider';
import { CardSparkVisual } from '@/components/ui/TelemetryVisuals';

interface BenchmarkStanding {
  id: string;
  handle: string;
  arenas: number;
  champFeed: number;
  academyFeed: number;
  total: number;
  isUser?: boolean;
}

const WORLD_CUP_CUTOFF_BENCHMARKS: BenchmarkStanding[] = [
  { id: 'wc-1', handle: '@euler-vanguard', arenas: 2219.0, champFeed: 63.0, academyFeed: 57.0, total: 2579.0 },
  { id: 'wc-2', handle: '@diophantine-edge', arenas: 2048.0, champFeed: 58.5, academyFeed: 46.5, total: 2393.0 },
  { id: 'wc-3', handle: '@p-adic-sentinel', arenas: 1939.0, champFeed: 52.5, academyFeed: 43.5, total: 2275.0 },
  { id: 'wc-4', handle: '@combinatorial-pulse', arenas: 1914.0, champFeed: 51.0, academyFeed: 45.0, total: 2250.0 },
  { id: 'wc-5', handle: '@euclidean-spark', arenas: 1617.5, champFeed: 40.5, academyFeed: 36.0, total: 1934.0 },
  { id: 'wc-6', handle: '@olympiad-contender', arenas: 1200.0, champFeed: 33.0, academyFeed: 27.0, total: 1500.0 },
];

export function AllRounderCalculator() {
  const [arenaValues, setArenaValues] = useState<number[]>(() =>
    ALL_ROUNDER_ARENA_INPUTS.map((a) => a.defaultVal),
  );
  const [champ, setChamp] = useState<number>(0);
  const [academy, setAcademy] = useState<number>(0);
  const [academyActive, setAcademyActive] = useState<boolean>(true);
  const [cleanMatches, setCleanMatches] = useState<number>(0);

  const res = useMemo(
    () =>
      computeAllRounderComposite({
        arenaElos: arenaValues,
        championshipElo: champ,
        memberAcademyElo: academy,
        academyActive,
        cleanMatches,
      }),
    [arenaValues, champ, academy, academyActive, cleanMatches],
  );

  const missingParts: string[] = [];
  if (!res.forgeEloMet) {
    missingParts.push(`${(1500 - res.overallAllRounder).toFixed(2)} ELO needed for 1500+`);
  }
  if (!res.forgeCleanMet) {
    missingParts.push(`${6 - cleanMatches} more consecutive clean matches needed`);
  }

  const totalDenominator = Math.max(1, res.overallAllRounder);
  const seedPct = (res.baseSeed / totalDenominator) * 100;
  const arenaPct = (res.rmsComponent / totalDenominator) * 100;
  const champPct = (res.champContrib / totalDenominator) * 100;
  const academyPct = (res.academyContrib / totalDenominator) * 100;

  const standings = useMemo(() => {
    const userRow: BenchmarkStanding = {
      id: 'wc-you',
      handle: '@you (Simulated Profile)',
      arenas: res.rmsComponent,
      champFeed: res.champContrib,
      academyFeed: res.academyContrib,
      total: res.overallAllRounder,
      isUser: true,
    };

    const combined = [...WORLD_CUP_CUTOFF_BENCHMARKS, userRow].sort((a, b) => b.total - a.total);
    const cutoffTotal = 2250.0;
    const rankLabel =
      res.overallAllRounder >= 2579
        ? '#1–#18'
        : res.overallAllRounder >= 2393
          ? '#19–#64'
          : res.overallAllRounder >= cutoffTotal
            ? '#65–#128'
            : res.overallAllRounder >= 1500
              ? '#129–#420'
              : '#421+';

    return { rows: combined, qualified: res.overallAllRounder >= cutoffTotal, rankLabel };
  }, [res]);

  const handleReset = () => {
    setArenaValues(ALL_ROUNDER_ARENA_INPUTS.map((a) => a.defaultVal));
    setChamp(0);
    setAcademy(0);
    setAcademyActive(true);
    setCleanMatches(0);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleReset}
          className="min-h-[38px] max-[480px]:w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-sky-400 hover:bg-sky-50 hover:text-sky-800 cursor-pointer whitespace-nowrap"
        >
          Reset Initial State (240.00)
        </button>
      </div>

      <FormulaBox
        formula="TRK-16 = round(240 + sqrt(sum(max(0, Arena_ELO_i - 60)^2 for i in 1..5) / 5) + 0.075 * (Championship_ELO + Active_Member_Academy_ELO), 2)"
        copyText="TRK-16 = round(240 + sqrt(sum(max(0, Arena_ELO_i - 60)^2 for i in 1..5) / 5) + 0.075 * (Championship_ELO + Active_Member_Academy_ELO), 2)"
        copyLabel="Copied to clipboard"
        accent="cyan"
      >
        <span>
          TRK-16 = round(240 + √(Σ<sub>i=1..5</sub> max(0, Arena_ELO<sub>i</sub> − 60)² / 5) + 0.075 ×
          (Championship ELO + Active Member Academy ELO), 2)
        </span>
      </FormulaBox>

      {/* Output Summary Grid (sticky on tablet/mobile <=992px) */}
      <div className="sticky-output-tablet grid grid-cols-1 md:grid-cols-2 gap-5 rounded-2xl bg-[#F8FAFC]/95 md:bg-transparent p-1.5 md:p-0">
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-sky-300">
          <div className="flex items-center justify-between gap-2">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
              LIVE OUTPUT · TRACK #16 (SEED 240.00)
            </div>
            <CardSparkVisual variant="orbit" accent="cyan" />
          </div>
          <div className="font-mono text-4xl font-bold text-[#0284C7] tabular-nums">
            {res.overallAllRounder.toFixed(2)}
          </div>

          {/* Composite Weight Contribution Bar */}
          <div className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div
              data-gsap="progress-bar"
              className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200"
            >
              <div
                className="h-full bg-slate-500 transition-all duration-300"
                style={{ width: `${seedPct}%` }}
                title="Base Seed: 240.00"
              />
              <div
                className="h-full bg-[#0284C7] transition-all duration-300"
                style={{ width: `${arenaPct}%` }}
                title={`5-Arena RMS Gain: ${res.rmsComponent.toFixed(2)}`}
              />
              <div
                className="h-full bg-[#D97706] transition-all duration-300"
                style={{ width: `${champPct}%` }}
                title={`0.075 × Champ: ${res.champContrib.toFixed(2)}`}
              />
              <div
                className="h-full bg-[#4F46E5] transition-all duration-300"
                style={{ width: `${academyPct}%` }}
                title={`0.075 × Active Academy: ${res.academyContrib.toFixed(2)}`}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-semibold tabular-nums">
              <span className="text-slate-600">Seed: 240.00</span>
              <span className="text-[#0284C7]">
                RMS: +{res.rmsComponent.toFixed(2)} ({arenaPct.toFixed(0)}%)
              </span>
              <span className="text-[#D97706]">
                0.075×Champ: +{res.champContrib.toFixed(2)}
              </span>
              <span className="text-[#4F46E5]">
                0.075×Acad: +{res.academyContrib.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-indigo-200 bg-indigo-50/70 px-3.5 py-2.5 font-mono text-xs font-semibold text-indigo-950 tabular-nums">
            240.00 + {res.rmsComponent.toFixed(2)} + (0.075 × {champ} = {res.champContrib.toFixed(2)}) + (0.075 ×{' '}
            {academyActive ? academy : 0} = {res.academyContrib.toFixed(2)}) = {res.overallAllRounder.toFixed(2)}
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-sky-300">
          <div className="flex items-center justify-between gap-2">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
              PORTAL #10 (ARITHMO FORGE · DEC 20 LAUNCH) &amp; WORLD CUP STATUS
            </div>
            <CardSparkVisual variant="shield" accent={res.forgeEligible ? 'emerald' : 'amber'} />
          </div>
          <div
            className={`font-mono text-3xl font-bold tabular-nums ${
              res.forgeEligible ? 'text-[#059669]' : 'text-[#D97706]'
            }`}
          >
            {res.forgeEligible ? 'Portal #10 Unlocked' : 'Locked'}
          </div>
          <p className="text-sm leading-relaxed text-[#475569]">
            {res.forgeEligible
              ? 'Both gates satisfied: 1500+ Overall All-Rounder ELO and 6+ consecutive clean matches for Portal #10 5-pillar authoring (launches Dec 20, 2026).'
              : `Requires: ${missingParts.join(' · ')} (Portal #10 5-pillar authoring launches Dec 20, 2026).`}
          </p>
          <div className="mt-auto border-t border-slate-200 pt-3 font-mono text-xs text-[#475569]">
            {res.overallAllRounder >= 1500
              ? 'World Cup Status: Active contender — Top 128 on the year-end Overall All-Rounder ELO leaderboard qualify directly.'
              : 'World Cup Status: Accumulating Track #16 rating — Top 128 on the year-end Overall All-Rounder ELO leaderboard qualify directly.'}
          </div>
        </div>
      </div>

      {/* 8 Symmetrical Input Cards (2x4 Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ALL_ROUNDER_ARENA_INPUTS.map((item, idx) => (
          <div
            key={item.id}
            className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-sky-300"
          >
            <TelemetrySlider
              id={`${item.id}-num`}
              label={item.label}
              value={arenaValues[idx]}
              min={0}
              max={2500}
              maxInput={5000}
              step={10}
              badgeText={item.track}
              valueAccentClass="text-[#0284C7]"
              onChange={(val) =>
                setArenaValues((prev) => prev.map((v, i) => (i === idx ? val : v)))
              }
            />
          </div>
        ))}

        {/* Championship ELO */}
        <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-sky-300">
          <TelemetrySlider
            id="ar-champ-num"
            label="Championship ELO (Track #17 · × 0.075)"
            value={champ}
            min={0}
            max={2000}
            maxInput={5000}
            step={10}
            badgeText={`+${res.champContrib.toFixed(2)}`}
            valueAccentClass="text-[#D97706]"
            onChange={setChamp}
          />
        </div>

        {/* Member Academy ELO */}
        <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-sky-300">
          <TelemetrySlider
            id="ar-acad-num"
            label="Member Academy ELO (Track #20 · × 0.075 active)"
            value={academy}
            min={0}
            max={2000}
            maxInput={5000}
            step={10}
            badgeText={academyActive ? `+${res.academyContrib.toFixed(2)}` : 'Frozen (+0.00)'}
            valueAccentClass="text-[#4F46E5]"
            onChange={setAcademy}
          />
          <div className="flex items-center justify-between gap-2 pt-1 font-mono text-[11px]">
            <span className="text-slate-500">Contributes 0.075× ONLY while active</span>
            <button
              type="button"
              onClick={() => setAcademyActive((v) => !v)}
              aria-pressed={academyActive}
              className={`rounded-md border px-2 py-0.5 font-semibold cursor-pointer ${
                academyActive
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                  : 'border-amber-300 bg-amber-50 text-amber-800'
              }`}
            >
              {academyActive ? 'Active' : 'Left / Removed (Frozen)'}
            </button>
          </div>
        </div>

        {/* Consecutive Clean Matches */}
        <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-sky-300">
          <TelemetrySlider
            id="ar-clean-num"
            label="Consecutive Clean Matches (Forge Gate: 6)"
            value={cleanMatches}
            min={0}
            max={12}
            maxInput={100}
            step={1}
            badgeText={`${cleanMatches} / 6`}
            valueAccentClass={cleanMatches >= 6 ? 'text-[#059669]' : 'text-[#D97706]'}
            onChange={setCleanMatches}
          />
        </div>
      </div>

      {/* Simulated Annual World Cup Cut-Off Standing */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Trophy className="h-5 w-5 text-[#D97706] shrink-0" aria-hidden="true" />
            <div>
              <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
                SIMULATED ANNUAL WORLD CUP STANDING (TOP 128 CUT-OFF)
              </div>
              <p className="text-xs text-[#475569]">
                Live Track #16 profile sorted against deterministic Top 128 leaderboard benchmarks
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-[#0F172A] tabular-nums">
              Projected Band: <strong className="text-[#0284C7]">{standings.rankLabel}</strong>
            </span>
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs font-semibold ${
                standings.qualified
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-amber-200 bg-amber-50 text-amber-800'
              }`}
            >
              {standings.qualified ? 'Qualified — Top 128' : 'Accumulating ELO'}
            </span>
          </div>
        </div>

        <div className="w-full md:overflow-x-auto lg:overflow-visible md:rounded-xl md:border md:border-slate-200 md:bg-white">
          <table className="telemetry-table block md:table w-full md:min-w-[640px] lg:min-w-full border-separate border-spacing-0 text-left text-xs">
            <thead className="hidden md:table-header-group bg-slate-900 text-white">
              <tr className="font-mono text-[11px] uppercase tracking-wider text-slate-100">
                <th className="border-b border-slate-700 bg-slate-900 px-4 py-3 whitespace-nowrap rounded-tl-xl">
                  Competitor Handle
                </th>
                <th className="border-b border-slate-700 bg-slate-900 px-4 py-3 text-right whitespace-nowrap">
                  5-Arena RMS Gain
                </th>
                <th className="border-b border-slate-700 bg-slate-900 px-4 py-3 text-right whitespace-nowrap">
                  0.075×Champ
                </th>
                <th className="border-b border-slate-700 bg-slate-900 px-4 py-3 text-right whitespace-nowrap">
                  0.075×Acad
                </th>
                <th className="border-b border-slate-700 bg-slate-900 px-4 py-3 text-right whitespace-nowrap">
                  Track #16 Total
                </th>
                <th className="border-b border-slate-700 bg-slate-900 px-4 py-3 text-right whitespace-nowrap rounded-tr-xl">
                  Cut-Off Status
                </th>
              </tr>
            </thead>
            <tbody className="block md:table-row-group">
              {standings.rows.map((row) => {
                const isCutLine = row.total === 2250.0 && !row.isUser;
                const statusBadgeClass =
                  row.total >= 2250
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                    : row.total >= 1500
                      ? 'border-sky-200 bg-sky-50 text-sky-700'
                      : 'border-amber-200 bg-amber-50 text-amber-800';
                const statusText =
                  row.total >= 2250
                    ? 'Top 128 Qualified'
                    : row.total >= 1500
                      ? 'Forge Eligible'
                      : 'Building ELO';

                return (
                  <tr
                    key={row.id}
                    className={`block md:table-row rounded-xl border p-4 mb-3.5 shadow-sm md:rounded-none md:border-0 md:p-0 md:mb-0 md:shadow-none ${
                      row.isUser
                        ? 'border-sky-300 bg-sky-50 font-semibold text-[#0F172A]'
                        : isCutLine
                          ? 'border-amber-300 bg-amber-50/70'
                          : 'border-slate-200/90 bg-white hover:bg-slate-50'
                    }`}
                  >
                    {/* Mobile Vertical Card (<768px) */}
                    <td colSpan={6} className="block md:hidden border-0 p-0">
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2 font-mono text-sm font-bold text-[#0F172A]">
                            <span className={row.isUser ? 'text-[#0284C7]' : 'text-[#0F172A]'}>
                              {row.handle}
                            </span>
                            {isCutLine && (
                              <span className="rounded border border-amber-300 bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                                #128 Line
                              </span>
                            )}
                          </div>
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${statusBadgeClass}`}
                          >
                            {statusText}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 rounded-lg border border-slate-200/80 bg-white/80 p-3 font-mono text-xs tabular-nums">
                          <div className="flex flex-col">
                            <span className="text-[10px] uppercase text-slate-500">5-Arena RMS Gain</span>
                            <strong className="text-[#475569]">{row.arenas.toFixed(2)}</strong>
                          </div>
                          <div className="flex flex-col text-right">
                            <span className="text-[10px] uppercase text-slate-500">Track #16 Total</span>
                            <strong className="text-[#0284C7]">{row.total.toFixed(2)}</strong>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[10px] uppercase text-slate-500">0.075×Champ</span>
                            <strong className="text-[#D97706]">+{row.champFeed.toFixed(2)}</strong>
                          </div>
                          <div className="flex flex-col text-right">
                            <span className="text-[10px] uppercase text-slate-500">0.075×Acad</span>
                            <strong className="text-[#4F46E5]">+{row.academyFeed.toFixed(2)}</strong>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Desktop Cells (>=768px) */}
                    <td
                      className={`hidden md:table-cell border-b border-slate-100 px-4 py-3 font-mono whitespace-nowrap ${
                        row.isUser ? 'text-[#0284C7]' : 'text-[#0F172A]'
                      }`}
                    >
                      {row.handle}
                      {isCutLine && (
                        <span className="ml-2 rounded border border-amber-300 bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                          #128 Line
                        </span>
                      )}
                    </td>
                    <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3 text-right font-mono tabular-nums text-[#475569]">
                      {row.arenas.toFixed(2)}
                    </td>
                    <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3 text-right font-mono tabular-nums text-[#D97706]">
                      +{row.champFeed.toFixed(2)}
                    </td>
                    <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3 text-right font-mono tabular-nums text-[#4F46E5]">
                      +{row.academyFeed.toFixed(2)}
                    </td>
                    <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3 text-right font-mono font-bold tabular-nums text-[#0284C7]">
                      {row.total.toFixed(2)}
                    </td>
                    <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3 text-right whitespace-nowrap">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${statusBadgeClass}`}
                      >
                        {statusText}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
