'use client';

import React, { useMemo, useState } from 'react';
import {
  HOME_SIMULATOR_ARENAS,
  HOME_SIMULATOR_PRESETS,
  computeAllRounderComposite,
  computeArenaAverage,
} from '@/data/telemetry-registry';
import { FormulaBox } from '@/components/ui/FormulaBox';

interface ArenaSliderState {
  key: string;
  label: string;
  genTrack: string;
  expTrack: string;
  gen: number;
  exp: number;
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
  const [champ, setChamp] = useState(500);
  const [academy, setAcademy] = useState(340);
  const [activePreset, setActivePreset] = useState<string>('baseline');

  const averages = useMemo(
    () => arenas.map((a) => computeArenaAverage(a.gen, a.exp)),
    [arenas],
  );

  const result = useMemo(
    () =>
      computeAllRounderComposite({
        arenaAverages: averages,
        championshipElo: champ,
        memberAcademyElo: academy,
      }),
    [averages, champ, academy],
  );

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
              className={`min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'border-cyan-500 bg-cyan-500/15 text-white'
                  : 'border-white/10 bg-[#111827]/75 text-slate-300 hover:border-cyan-500/40 hover:text-white'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* 2x2 Output Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <div className="font-mono text-xs tracking-wider text-cyan-400">
            TRACK #16 COMPOSITE
          </div>
          <div className="font-mono text-3xl font-bold text-cyan-400 tabular-nums">
            {result.overallAllRounder.toFixed(1)}
          </div>
          <FormulaBox
            formula="Overall All-Rounder = Σ(5 Arenas) + 0.35×Champ + 0.50×Academy"
            copyText="Overall All-Rounder ELO = Sum(i=1 to 5)[Arena ELO_i] + (0.35 * Championship ELO) + (0.50 * Member Academy ELO)"
            copyLabel="Copied All-Rounder formula"
            accent="cyan"
          />
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <div className="font-mono text-xs tracking-wider text-cyan-400">
            TRACKS #11–#15 SUM
          </div>
          <div className="font-mono text-3xl font-bold text-violet-400 tabular-nums">
            {result.arenaSum.toFixed(1)}
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            Combined sum of Algebra, Combinatorics, Geometry, Number Theory &amp; Mixed averages
          </p>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <div className="font-mono text-xs tracking-wider text-cyan-400">
            FORGE GATE (1500+)
          </div>
          <div
            className={`font-mono text-3xl font-bold tabular-nums ${
              result.forgeEligible ? 'text-emerald-400' : 'text-amber-400'
            }`}
          >
            {result.forgeEligible ? 'Eligible (1500+)' : 'Pending'}
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            {result.forgeEligible
              ? `Cleared 1500+ Forge gate by +${(result.overallAllRounder - 1500).toFixed(1)} ELO`
              : `${(1500 - result.overallAllRounder).toFixed(1)} ELO remaining to unlock 1500+ Forge`}
          </p>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <div className="font-mono text-xs tracking-wider text-cyan-400">
            WORLD CUP READINESS
          </div>
          <div
            className={`font-mono text-3xl font-bold tabular-nums ${
              result.forgeEligible ? 'text-cyan-400' : 'text-amber-400'
            }`}
          >
            {result.forgeEligible ? 'Contending' : 'Top 128 Cut'}
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            Top 128 on the Overall All-Rounder ELO leaderboard qualify annually
          </p>
        </div>
      </div>

      {/* 5 Arena Sliders (5th Mixed Arena spans full row on md+ to eliminate orphan card) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {arenas.map((arena, idx) => {
          const avg = averages[idx];
          const isFifth = idx === arenas.length - 1;
          const displayTitle =
            arena.label === 'Mixed Arena' ? 'Mixed Arena' : `${arena.label} Arena`;
          return (
            <div
              key={arena.key}
              className={`flex flex-col gap-4 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40 ${
                isFifth ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-white">
                  {displayTitle}
                </h3>
                <span className="font-mono text-sm font-semibold text-cyan-400 tabular-nums">
                  Avg: {avg.toFixed(1)}
                </span>
              </div>

              <div className={`grid gap-4 ${isFifth ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-300">
                    <label htmlFor={`home-gen-${arena.key}`}>
                      Track {arena.genTrack} General (Seed 200)
                    </label>
                    <span className="font-mono font-semibold text-slate-100 tabular-nums">
                      {arena.gen}
                    </span>
                  </div>
                  <input
                    id={`home-gen-${arena.key}`}
                    type="range"
                    min={0}
                    max={1500}
                    step={10}
                    value={arena.gen}
                    onChange={(e) => updateArenaValue(idx, 'gen', Number(e.target.value))}
                    className="telemetry-range"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-300">
                    <label htmlFor={`home-exp-${arena.key}`}>
                      Track {arena.expTrack} Expert (Seed 0)
                    </label>
                    <span className="font-mono font-semibold text-slate-100 tabular-nums">
                      {arena.exp}
                    </span>
                  </div>
                  <input
                    id={`home-exp-${arena.key}`}
                    type="range"
                    min={0}
                    max={1500}
                    step={10}
                    value={arena.exp}
                    onChange={(e) => updateArenaValue(idx, 'exp', Number(e.target.value))}
                    className="telemetry-range"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Track #17 & Track #20 Macro Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <div className="flex items-center justify-between gap-2 text-sm">
            <label htmlFor="home-sim-champ" className="font-semibold text-white">
              Track #17 · Championship ELO (35% weight)
            </label>
            <span className="font-mono font-semibold text-amber-400 tabular-nums">
              {champ}
            </span>
          </div>
          <input
            id="home-sim-champ"
            type="range"
            min={0}
            max={1500}
            step={10}
            value={champ}
            onChange={(e) => {
              setActivePreset('');
              setChamp(Number(e.target.value));
            }}
            className="telemetry-range"
          />
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
            <span>500-Seed Contests #1–#6</span>
            <span aria-hidden="true">·</span>
            <span>
              Contribution:{' '}
              <strong className="text-amber-400 tabular-nums">
                +{result.champContrib.toFixed(1)}
              </strong>
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <div className="flex items-center justify-between gap-2 text-sm">
            <label htmlFor="home-sim-academy" className="font-semibold text-white">
              Track #20 · Member Academy ELO (50% weight)
            </label>
            <span className="font-mono font-semibold text-cyan-400 tabular-nums">
              {academy}
            </span>
          </div>
          <input
            id="home-sim-academy"
            type="range"
            min={0}
            max={1500}
            step={10}
            value={academy}
            onChange={(e) => {
              setActivePreset('');
              setAcademy(Number(e.target.value));
            }}
            className="telemetry-range"
          />
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
            <span>Dual-Layer Cohort Telemetry</span>
            <span aria-hidden="true">·</span>
            <span>
              Contribution:{' '}
              <strong className="text-cyan-400 tabular-nums">
                +{result.academyContrib.toFixed(1)}
              </strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
