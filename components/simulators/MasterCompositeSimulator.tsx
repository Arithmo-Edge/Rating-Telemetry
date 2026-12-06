'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Award, CheckCircle2, Clock } from 'lucide-react';
import {
  ALL_ROUNDER_RANK_TIERS,
  HOME_SIMULATOR_ARENAS,
  HOME_SIMULATOR_PRESETS,
  computeAllRounderComposite,
  computeWeightedArenaElo,
} from '@/data/telemetry-registry';
import { FormulaBox } from '@/components/ui/FormulaBox';
import { TelemetrySlider } from '@/components/ui/TelemetrySlider';
import { CardSparkVisual } from '@/components/ui/TelemetryVisuals';

interface ArenaSliderState {
  key: string;
  label: string;
  genTrack: string;
  expTrack: string;
  gen: number;
  exp: number;
}

function ArenaRadarPentagon({
  axes,
}: {
  axes: Array<{ track: string; shortLabel: string; value: number }>;
}) {
  const w = 320;
  const h = 264;
  const cx = w / 2;
  const cy = 134;
  const maxR = 82;
  const scaleMax = 3000;
  const levels = [0.25, 0.5, 0.75, 1];

  const pointAt = (idx: number, ratio: number) => {
    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / axes.length;
    return {
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio,
    };
  };

  const dataPoints = axes.map((a, idx) => {
    const clampedRatio = Math.min(1, Math.max(0.03, a.value / scaleMax));
    return pointAt(idx, clampedRatio);
  });

  const polygonPoints = dataPoints
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(' ');

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-3.5">
      <div className="mb-1 flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-wider text-slate-500">
        <span>5-Arena Radar · #11–#15</span>
        <span className="font-semibold text-[#0284C7] tabular-nums">Scale 0–3000</span>
      </div>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="h-auto w-full max-w-[310px]"
        role="img"
        aria-label="Live 5-Arena Radar Chart for Tracks #11 to #15"
      >
        <defs>
          <radialGradient id="radarPolyGradLight" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#0284C7" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.16" />
          </radialGradient>
        </defs>

        {levels.map((lvl) => {
          const ringPts = axes
            .map((_, idx) => {
              const pt = pointAt(idx, lvl);
              return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
            })
            .join(' ');
          return (
            <polygon
              key={lvl}
              points={ringPts}
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="1"
            />
          );
        })}

        {axes.map((axis, idx) => {
          const outer = pointAt(idx, 1);
          const labelPt = pointAt(idx, 1.24);
          const anchor =
            Math.abs(labelPt.x - cx) < 10
              ? 'middle'
              : labelPt.x > cx
                ? 'start'
                : 'end';
          return (
            <g key={axis.track}>
              <line
                x1={cx}
                y1={cy}
                x2={outer.x}
                y2={outer.y}
                stroke="#CBD5E1"
                strokeWidth="1"
              />
              <text
                x={labelPt.x}
                y={labelPt.y - 3}
                textAnchor={anchor}
                fill="#334155"
                fontFamily="var(--font-mono), JetBrains Mono, monospace"
                fontSize="9.5"
                fontWeight="600"
              >
                {axis.track} {axis.shortLabel}
              </text>
              <text
                x={labelPt.x}
                y={labelPt.y + 9}
                textAnchor={anchor}
                fill="#0284C7"
                fontFamily="var(--font-mono), JetBrains Mono, monospace"
                fontSize="9.5"
                fontWeight="700"
              >
                {axis.value.toFixed(0)}
              </text>
            </g>
          );
        })}

        <polygon
          points={polygonPoints}
          fill="url(#radarPolyGradLight)"
          stroke="#0284C7"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {dataPoints.map((pt, idx) => (
          <circle
            key={axes[idx].track}
            cx={pt.x}
            cy={pt.y}
            r="4.2"
            fill="#4F46E5"
            stroke="#FFFFFF"
            strokeWidth="1.8"
          />
        ))}
      </svg>
    </div>
  );
}

export function MasterCompositeSimulator() {
  const [arenas, setArenas] = useState<ArenaSliderState[]>(() =>
    HOME_SIMULATOR_ARENAS.map((a) => ({
      key: a.key,
      label: a.label,
      genTrack: a.genTrack,
      expTrack: a.expTrack,
      gen: a.genDefault,
      exp: a.expDefault,
    })),
  );
  const [champ, setChamp] = useState(0);
  const [academy, setAcademy] = useState(0);
  const [academyActive, setAcademyActive] = useState(true);
  const [activePreset, setActivePreset] = useState<string>('baseline');

  const arenaElos = useMemo(
    () => arenas.map((a) => computeWeightedArenaElo(a.gen, a.exp)),
    [arenas],
  );

  const result = useMemo(
    () =>
      computeAllRounderComposite({
        arenaElos,
        championshipElo: champ,
        memberAcademyElo: academy,
        academyActive,
      }),
    [arenaElos, champ, academy, academyActive],
  );

  const arenaByKey = useMemo(() => {
    const map: Record<string, number> = {};
    arenas.forEach((a, i) => {
      map[a.key] = arenaElos[i];
    });
    return map;
  }, [arenas, arenaElos]);

  const radarAxes = useMemo(
    () => [
      { track: '#11', shortLabel: 'NT', value: arenaByKey.nt ?? 60 },
      { track: '#12', shortLabel: 'Alg', value: arenaByKey.alg ?? 60 },
      { track: '#13', shortLabel: 'Geo', value: arenaByKey.geo ?? 60 },
      { track: '#14', shortLabel: 'Comb', value: arenaByKey.cmb ?? 60 },
      { track: '#15', shortLabel: 'Mixed', value: arenaByKey.mix ?? 60 },
    ],
    [arenaByKey],
  );

  const forgePct = Math.min(100, Math.max(0, (result.overallAllRounder / 1500) * 100));

  const allRounderRank = useMemo(() => {
    const val = result.overallAllRounder;
    if (val < 600) return ALL_ROUNDER_RANK_TIERS[0];
    if (val < 900) return ALL_ROUNDER_RANK_TIERS[1];
    if (val < 1200) return ALL_ROUNDER_RANK_TIERS[2];
    if (val < 1500) return ALL_ROUNDER_RANK_TIERS[3];
    if (val < 1800) return ALL_ROUNDER_RANK_TIERS[4];
    if (val < 2100) return ALL_ROUNDER_RANK_TIERS[5];
    if (val < 2400) return ALL_ROUNDER_RANK_TIERS[6];
    if (val < 2700) return ALL_ROUNDER_RANK_TIERS[7];
    if (val < 3000) return ALL_ROUNDER_RANK_TIERS[8];
    return ALL_ROUNDER_RANK_TIERS[9];
  }, [result.overallAllRounder]);

  const updateArenaValue = (index: number, field: 'gen' | 'exp', value: number) => {
    setActivePreset('');
    setArenas((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item)),
    );
  };

  const applyPreset = (presetId: string, gen: number, exp: number, c: number, a: number) => {
    setActivePreset(presetId);
    setArenas((prev) => prev.map((item) => ({ ...item, gen, exp })));
    setChamp(c);
    setAcademy(a);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Preset Buttons */}
      <div className="flex flex-wrap items-center gap-2.5">
        {HOME_SIMULATOR_PRESETS.map((preset) => {
          const isActive = activePreset === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() =>
                applyPreset(
                  preset.id,
                  preset.gen,
                  preset.exp,
                  preset.champ,
                  preset.academy,
                )
              }
              className={`min-h-[38px] max-[480px]:w-full rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'border-[#0284C7] bg-[#0284C7] text-white shadow-xs'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400 hover:bg-sky-50 hover:text-sky-800'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Live Output Dashboard (sticky below 992px) */}
      <div className="sticky-output-tablet grid grid-cols-1 md:grid-cols-2 gap-5 rounded-2xl bg-[#F8FAFC]/95 md:bg-transparent p-1 md:p-0">
        {/* Track #16 Composite + Live 5-Arena Radar Chart */}
        <div className="md:col-span-2 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-sky-300">
          <div className="flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
                  TRACK #16 COMPOSITE
                </div>
                <CardSparkVisual variant="orbit" accent="cyan" />
              </div>
              <div className="flex flex-wrap items-baseline gap-3">
                <div className="font-mono text-4xl font-bold text-[#0284C7] tabular-nums">
                  {result.overallAllRounder.toFixed(2)}
                </div>
                <span className="font-mono text-xs text-[#475569] tabular-nums">
                  = 240.00 + {result.rmsComponent.toFixed(2)} + {result.champContrib.toFixed(2)} +{' '}
                  {result.academyContrib.toFixed(2)}
                </span>
              </div>
            </div>

              <FormulaBox
              formula="TRK-16 = round(240 + sqrt(sum(max(0, Arena_ELO_i - 60)^2)/5) + 0.075 × (Champ + Active Acad), 2)"
              copyText="TRK-16 = round(240 + sqrt(sum(max(0, Arena_ELO_i - 60)^2 for i in 1..5) / 5) + 0.075 * (Championship_ELO + Active_Member_Academy_ELO), 2)"
              copyLabel="Copied to clipboard"
              accent="cyan"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-indigo-200 bg-indigo-50/75 px-3.5 py-2">
              <div className="flex items-center gap-2 font-mono text-xs">
                <Award className="h-4 w-4 text-[#4F46E5] shrink-0" aria-hidden="true" />
                <span className="text-[#475569]">Track #16 Rank ({allRounderRank.band}):</span>
                <strong className="text-[#4F46E5]">{allRounderRank.title}</strong>
              </div>
              <Link
                href="/tiers-and-ranks"
                className="font-mono text-xs font-semibold text-[#0284C7] hover:underline whitespace-nowrap"
              >
                View Full 100-Rank Matrix →
              </Link>
            </div>
          </div>

          <ArenaRadarPentagon axes={radarAxes} />
        </div>

        {/* Tracks #11-#15 RMS Gain */}
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-sky-300">
          <div className="flex items-center justify-between gap-2">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#4F46E5]">
              5-ARENA RMS GAIN ABOVE 60
            </div>
            <CardSparkVisual variant="spark" accent="indigo" />
          </div>
          <div className="font-mono text-3xl font-bold text-[#4F46E5] tabular-nums">
            +{result.rmsComponent.toFixed(2)}
          </div>
          <p className="text-sm leading-relaxed text-[#475569]">
            Root Mean Square deviation across all 5 Weighted (70/30) Arena ELOs above 60, added to the 240.00 starting seed
          </p>
        </div>

        {/* Animated Forge Gate (1500+) Progress Bar Card */}
        <div
          className={`flex flex-col gap-3 rounded-xl border bg-white p-5 shadow-sm transition-all duration-300 ${
            result.forgeEligible
              ? 'border-emerald-400 shadow-[0_6px_24px_rgba(5,150,105,0.12)]'
              : 'border-amber-300'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
              FORGE GATE (1500+)
            </div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                result.forgeEligible
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-amber-200 bg-amber-50 text-amber-800'
              }`}
            >
              {result.forgeEligible ? (
                <>
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  <span>Unlocked · Eligible</span>
                </>
              ) : (
                <>
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  <span>Pending · {forgePct.toFixed(0)}%</span>
                </>
              )}
            </span>
          </div>

          <div
            className={`font-mono text-3xl font-bold tabular-nums ${
              result.forgeEligible ? 'text-[#059669]' : 'text-[#D97706]'
            }`}
          >
            {result.forgeEligible ? 'Eligible (1500+)' : 'Pending'}
          </div>

          {/* Horizontal Animated Progress Bar */}
          <div className="flex flex-col gap-1.5">
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 border border-slate-200">
              <div
                data-gsap="progress-bar"
                className={`h-full rounded-full transition-all duration-300 ${
                  result.forgeEligible
                    ? 'bg-gradient-to-r from-[#059669] to-[#0284C7]'
                    : 'bg-gradient-to-r from-[#D97706] to-[#0284C7]'
                }`}
                style={{ width: `${forgePct}%` }}
              />
            </div>
            <div className="flex items-center justify-between font-mono text-[11px] text-[#475569] tabular-nums">
              <span>240 Seed</span>
              <span>{forgePct.toFixed(1)}% toward 1500.00 Gate</span>
              <span>1500+</span>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[#475569]">
            {result.forgeEligible
              ? `Cleared 1500+ Forge gate by +${(result.overallAllRounder - 1500).toFixed(2)} ELO`
              : `${(1500 - result.overallAllRounder).toFixed(2)} ELO remaining to unlock 1500+ Forge`}
          </p>
        </div>

        {/* World Cup Readiness (Spans full row on md+ so 0-orphan balance) */}
        <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-sky-300">
          <div className="flex items-center gap-3">
            <CardSparkVisual
              variant="shield"
              accent={
                result.overallAllRounder >= 2250
                  ? 'emerald'
                  : result.forgeEligible
                    ? 'cyan'
                    : 'amber'
              }
            />
            <div className="flex flex-col gap-0.5">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
                WORLD CUP READINESS
              </div>
              <p className="text-sm leading-relaxed text-[#475569]">
                Top 128 on the Overall All-Rounder ELO leaderboard qualify annually
              </p>
            </div>
          </div>
          <div
            className={`font-mono text-2xl sm:text-3xl font-bold tabular-nums whitespace-nowrap ${
              result.overallAllRounder >= 2250
                ? 'text-[#059669]'
                : result.forgeEligible
                  ? 'text-[#0284C7]'
                  : 'text-[#D97706]'
            }`}
          >
            {result.overallAllRounder >= 2250
              ? 'Top 128 Qualified'
              : result.forgeEligible
                ? 'Contending'
                : 'Top 128 Cut'}
          </div>
        </div>
      </div>

      {/* 5 Arena Sliders (5th Mixed Arena spans full row on md+ to eliminate orphan card) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {arenas.map((arena, idx) => {
          const weightedArenaElo = arenaElos[idx];
          const isFifth = idx === arenas.length - 1;
          const displayTitle =
            arena.label === 'Mixed Arena' ? 'Mixed Arena' : `${arena.label} Arena`;
          return (
            <div
              key={arena.key}
              className={`flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-sky-300 ${
                isFifth ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <CardSparkVisual variant="layers" accent={isFifth ? 'amber' : 'cyan'} />
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    {displayTitle}
                  </h3>
                </div>
                <span className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 font-mono text-xs font-bold text-[#0284C7] tabular-nums">
                  Weighted (70/30): {weightedArenaElo}
                </span>
              </div>

              <div className={`grid gap-4 ${isFifth ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                <TelemetrySlider
                  id={`home-gen-${arena.key}`}
                  label={`Track ${arena.genTrack} General (Seed 200)`}
                  value={arena.gen}
                  min={0}
                  max={2800}
                  maxInput={3500}
                  step={10}
                  valueAccentClass="text-[#0284C7]"
                  onChange={(val) => updateArenaValue(idx, 'gen', val)}
                />

                <TelemetrySlider
                  id={`home-exp-${arena.key}`}
                  label={`Track ${arena.expTrack} Expert (Seed 0)`}
                  value={arena.exp}
                  min={0}
                  max={2800}
                  maxInput={3500}
                  step={10}
                  valueAccentClass="text-[#4F46E5]"
                  onChange={(val) => updateArenaValue(idx, 'exp', val)}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Track #17 & Track #20 Macro Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-sky-300">
          <TelemetrySlider
            id="home-sim-champ"
            label="Track #17 · Championship ELO (0.075× weight)"
            value={champ}
            min={0}
            max={2000}
            maxInput={3500}
            step={10}
            valueAccentClass="text-[#D97706]"
            badgeText={`+${result.champContrib.toFixed(2)}`}
            onChange={(val) => {
              setActivePreset('');
              setChamp(val);
            }}
          />
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#475569]">
            <span>Seed 0 · 500-Baseline (6 Contests)</span>
            <span aria-hidden="true">·</span>
            <span>
              Contribution:{' '}
              <strong className="text-[#D97706] tabular-nums">
                +{result.champContrib.toFixed(2)}
              </strong>
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-sky-300">
          <TelemetrySlider
            id="home-sim-academy"
            label="Track #20 · Member Academy ELO (0.075× active)"
            value={academy}
            min={0}
            max={2000}
            maxInput={3500}
            step={10}
            valueAccentClass="text-[#059669]"
            badgeText={academyActive ? `+${result.academyContrib.toFixed(2)}` : 'Frozen (+0.00)'}
            onChange={(val) => {
              setActivePreset('');
              setAcademy(val);
            }}
          />
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#475569]">
            <span>
              Contribution:{' '}
              <strong className="text-[#059669] tabular-nums">
                +{result.academyContrib.toFixed(2)}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => setAcademyActive((v) => !v)}
              aria-pressed={academyActive}
              className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                academyActive
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : 'border-amber-300 bg-amber-50 text-amber-800'
              }`}
            >
              {academyActive ? 'Membership Active (0.075×)' : 'Left / Removed (Frozen)'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
