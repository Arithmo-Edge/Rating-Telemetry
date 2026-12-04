'use client';

import React, { useMemo, useState } from 'react';
import {
  ALL_ROUNDER_ARENA_INPUTS,
  computeAllRounderComposite,
} from '@/data/telemetry-registry';
import { FormulaBox } from '@/components/ui/FormulaBox';

export function AllRounderCalculator() {
  const [arenaValues, setArenaValues] = useState<number[]>(() =>
    ALL_ROUNDER_ARENA_INPUTS.map((a) => a.defaultVal),
  );
  const [champ, setChamp] = useState<number>(0);
  const [academy, setAcademy] = useState<number>(0);
  const [cleanMatches, setCleanMatches] = useState<number>(0);

  const res = useMemo(
    () =>
      computeAllRounderComposite({
        arenaAverages: arenaValues,
        championshipElo: champ,
        memberAcademyElo: academy,
        cleanMatches,
      }),
    [arenaValues, champ, academy, cleanMatches],
  );

  const missingParts: string[] = [];
  if (!res.forgeEloMet) {
    missingParts.push(`${(1500 - res.overallAllRounder).toFixed(1)} ELO needed for 1500+`);
  }
  if (!res.forgeCleanMet) {
    missingParts.push(`${6 - cleanMatches} more consecutive clean matches needed`);
  }

  const handleReset = () => {
    setArenaValues(ALL_ROUNDER_ARENA_INPUTS.map((a) => a.defaultVal));
    setChamp(0);
    setAcademy(0);
    setCleanMatches(0);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleReset}
          className="min-h-[38px] rounded-lg border border-white/10 bg-[#111827]/75 px-4 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-500/40 hover:text-white cursor-pointer whitespace-nowrap"
        >
          Reset Initial State (500)
        </button>
      </div>

      <FormulaBox
        formula="Overall All-Rounder ELO = Σ (i=1 to 5) [Arena ELO_i] + (0.35 × Championship ELO) + (0.50 × Member Academy ELO)"
        copyText="Overall All-Rounder ELO = Sum(i=1 to 5)[Arena ELO_i] + (0.35 * Championship ELO) + (0.50 * Member Academy ELO)"
        copyLabel="Copied All-Rounder formula"
        accent="cyan"
      >
        <span>
          Overall All-Rounder ELO = Σ (i=1 to 5) [Arena ELO<sub>i</sub>] + (0.35 × Championship
          ELO) + (0.50 × Member Academy ELO)
        </span>
      </FormulaBox>

      {/* Output Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <div className="font-mono text-xs tracking-wider text-cyan-400">
            LIVE OUTPUT · TRACK #16
          </div>
          <div className="font-mono text-4xl font-bold text-cyan-400 tabular-nums">
            {res.overallAllRounder.toFixed(1)}
          </div>
          <div className="rounded-lg border border-violet-500/30 bg-[#090D16]/90 px-3.5 py-2.5 font-mono text-xs text-slate-200 tabular-nums">
            {res.arenaSum.toFixed(1)} + (0.35 × {champ} = {res.champContrib.toFixed(1)}) + (0.50 ×{' '}
            {academy} = {res.academyContrib.toFixed(1)}) = {res.overallAllRounder.toFixed(1)}
          </div>
          <div className="font-mono text-xs text-slate-400 tabular-nums">
            5 Arenas Sum: {res.arenaSum.toFixed(1)} · 0.35 × Champ: +{res.champContrib.toFixed(1)} ·
            0.50 × Academy: +{res.academyContrib.toFixed(1)}
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <div className="font-mono text-xs tracking-wider text-cyan-400">
            PORTAL #10 (ARITHMO FORGE) &amp; WORLD CUP STATUS
          </div>
          <div
            className={`font-mono text-3xl font-bold tabular-nums ${
              res.forgeEligible ? 'text-emerald-400' : 'text-amber-400'
            }`}
          >
            {res.forgeEligible ? 'Portal #10 Unlocked' : 'Locked'}
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            {res.forgeEligible
              ? 'Both gates satisfied: 1500+ Overall All-Rounder ELO and 6+ consecutive clean matches.'
              : `Requires: ${missingParts.join(' · ')}.`}
          </p>
          <div className="border-t border-white/10 pt-3 font-mono text-xs text-slate-400">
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
            className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40"
          >
            <div className="flex items-center justify-between gap-2 text-sm">
              <label htmlFor={`${item.id}-num`} className="font-semibold text-white">
                {item.label}
              </label>
              <span className="font-mono text-xs text-cyan-400">{item.track}</span>
            </div>
            <div className="grid grid-cols-[1fr_104px] items-center gap-3">
              <input
                type="range"
                min={0}
                max={2500}
                step={10}
                value={Math.min(2500, arenaValues[idx])}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setArenaValues((prev) => prev.map((v, i) => (i === idx ? val : v)));
                }}
                aria-label={`${item.label} slider`}
                className="telemetry-range"
              />
              <input
                id={`${item.id}-num`}
                type="number"
                min={0}
                max={5000}
                step={1}
                value={arenaValues[idx]}
                onChange={(e) => {
                  const val = Math.max(0, Number(e.target.value || 0));
                  setArenaValues((prev) => prev.map((v, i) => (i === idx ? val : v)));
                }}
                className="min-h-[40px] w-full rounded-lg border border-white/10 bg-[#090D16] px-3 py-1.5 font-mono text-sm text-white tabular-nums focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>
        ))}

        {/* Championship ELO */}
        <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <div className="flex items-center justify-between gap-2 text-sm">
            <label htmlFor="ar-champ-num" className="font-semibold text-white">
              Championship ELO (Track #17 · × 0.35)
            </label>
            <span className="font-mono text-xs font-semibold text-amber-400 tabular-nums">
              +{res.champContrib.toFixed(1)}
            </span>
          </div>
          <div className="grid grid-cols-[1fr_104px] items-center gap-3">
            <input
              type="range"
              min={0}
              max={2000}
              step={10}
              value={Math.min(2000, champ)}
              onChange={(e) => setChamp(Number(e.target.value))}
              aria-label="Championship ELO slider"
              className="telemetry-range"
            />
            <input
              id="ar-champ-num"
              type="number"
              min={0}
              max={5000}
              step={1}
              value={champ}
              onChange={(e) => setChamp(Math.max(0, Number(e.target.value || 0)))}
              className="min-h-[40px] w-full rounded-lg border border-white/10 bg-[#090D16] px-3 py-1.5 font-mono text-sm text-white tabular-nums focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Member Academy ELO */}
        <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <div className="flex items-center justify-between gap-2 text-sm">
            <label htmlFor="ar-acad-num" className="font-semibold text-white">
              Member Academy ELO (Track #20 · × 0.50)
            </label>
            <span className="font-mono text-xs font-semibold text-emerald-400 tabular-nums">
              +{res.academyContrib.toFixed(1)}
            </span>
          </div>
          <div className="grid grid-cols-[1fr_104px] items-center gap-3">
            <input
              type="range"
              min={0}
              max={2000}
              step={10}
              value={Math.min(2000, academy)}
              onChange={(e) => setAcademy(Number(e.target.value))}
              aria-label="Member Academy ELO slider"
              className="telemetry-range"
            />
            <input
              id="ar-acad-num"
              type="number"
              min={0}
              max={5000}
              step={1}
              value={academy}
              onChange={(e) => setAcademy(Math.max(0, Number(e.target.value || 0)))}
              className="min-h-[40px] w-full rounded-lg border border-white/10 bg-[#090D16] px-3 py-1.5 font-mono text-sm text-white tabular-nums focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Consecutive Clean Matches */}
        <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <div className="flex items-center justify-between gap-2 text-sm">
            <label htmlFor="ar-clean-num" className="font-semibold text-white">
              Consecutive Clean Matches (Forge Gate: 6)
            </label>
            <span className="font-mono text-xs font-semibold text-amber-400 tabular-nums">
              {cleanMatches} / 6
            </span>
          </div>
          <div className="grid grid-cols-[1fr_104px] items-center gap-3">
            <input
              type="range"
              min={0}
              max={12}
              step={1}
              value={Math.min(12, cleanMatches)}
              onChange={(e) => setCleanMatches(Number(e.target.value))}
              aria-label="Consecutive clean matches slider"
              className="telemetry-range"
            />
            <input
              id="ar-clean-num"
              type="number"
              min={0}
              max={100}
              step={1}
              value={cleanMatches}
              onChange={(e) => setCleanMatches(Math.max(0, Number(e.target.value || 0)))}
              className="min-h-[40px] w-full rounded-lg border border-white/10 bg-[#090D16] px-3 py-1.5 font-mono text-sm text-white tabular-nums focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
