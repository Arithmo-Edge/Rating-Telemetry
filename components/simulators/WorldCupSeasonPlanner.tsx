'use client';

import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Compass, Target } from 'lucide-react';
import { TelemetrySlider } from '@/components/ui/TelemetrySlider';

const TARGET_BANDS = [
  { id: 'forge', label: 'Portal #10 Forge Gate', target: 1500, desc: 'Launches Dec 20, 2026 (5-pillar authoring) · Requires 1500+ ELO + 6 consecutive clean matches' },
  { id: 'cutoff', label: 'World Cup #128 Cut-Off', target: 2250, desc: 'Projected year-end Top 128 direct qualification threshold' },
  { id: 'seed64', label: 'Top 64 Seed Bracket', target: 2393, desc: 'Upper half Annual World Cup seeding band' },
  { id: 'podium', label: 'Top 16 Main Event Pod', target: 2579, desc: 'Elite multi-arena + championship + academy mastery' },
] as const;

export function WorldCupSeasonPlanner() {
  const [targetId, setTargetId] = useState<(typeof TARGET_BANDS)[number]['id']>('cutoff');
  const [arenaLevel, setArenaLevel] = useState<number>(1400);
  const [currentChamp, setCurrentChamp] = useState<number>(480);
  const [currentAcademy, setCurrentAcademy] = useState<number>(440);
  const [academyActive, setAcademyActive] = useState<boolean>(true);
  const [cleanStreak, setCleanStreak] = useState<number>(6);

  const selectedTarget = TARGET_BANDS.find((t) => t.id === targetId) || TARGET_BANDS[1];

  const metrics = useMemo(() => {
    const rmsGain = Math.max(0, arenaLevel - 60);
    const champFeed = 0.075 * currentChamp;
    const academyFeed = academyActive ? 0.075 * currentAcademy : 0;
    const currentTotal = Number((240 + rmsGain + champFeed + academyFeed).toFixed(2));
    const gap = Math.max(0, Number((selectedTarget.target - currentTotal).toFixed(2)));
    const progressPct = Math.min(100, (currentTotal / selectedTarget.target) * 100);

    // Equivalent ways to close the gap cleanly via single sources
    const perArenaNeeded = gap > 0 ? Math.ceil(gap) : 0;
    const champNeeded = gap > 0 ? Math.ceil(gap / 0.075) : 0;
    const academyNeeded = gap > 0 ? Math.ceil(gap / 0.075) : 0;

    return {
      rmsGain,
      champFeed,
      academyFeed,
      currentTotal,
      gap,
      progressPct,
      perArenaNeeded,
      champNeeded,
      academyNeeded,
      forgeUnlocked: currentTotal >= 1500 && cleanStreak >= 6,
    };
  }, [arenaLevel, currentChamp, currentAcademy, academyActive, selectedTarget, cleanStreak]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        {TARGET_BANDS.map((band) => {
          const active = band.id === targetId;
          return (
            <button
              key={band.id}
              type="button"
              onClick={() => setTargetId(band.id)}
              className={`min-h-[38px] rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'border-[#0B1120] bg-[#0B1120] text-cyan-300 shadow-xs'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400'
              }`}
            >
              {band.label} ({band.target})
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-6 items-start">
        <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-slate-50/75 p-5">
          <TelemetrySlider
            id="wc-arenas-sum"
            label="5-Arena Weighted Rating Level (#11–#15 · Seed 60)"
            value={arenaLevel}
            min={60}
            max={3000}
            maxInput={4000}
            step={10}
            badgeText={`RMS +${metrics.rmsGain}`}
            valueAccentClass="text-[#0284C7]"
            onChange={setArenaLevel}
          />
          <TelemetrySlider
            id="wc-champ-val"
            label="Championship ELO (#17 · × 0.075)"
            value={currentChamp}
            min={0}
            max={2000}
            maxInput={3500}
            step={10}
            badgeText={`+${metrics.champFeed.toFixed(2)}`}
            valueAccentClass="text-[#D97706]"
            onChange={setCurrentChamp}
          />
          <div className="flex flex-col gap-2">
            <TelemetrySlider
              id="wc-acad-val"
              label="Member Academy ELO (#20 · × 0.075 active)"
              value={currentAcademy}
              min={0}
              max={2000}
              maxInput={3500}
              step={10}
              badgeText={academyActive ? `+${metrics.academyFeed.toFixed(2)}` : 'Frozen (+0.00)'}
              valueAccentClass="text-[#4F46E5]"
              onChange={setCurrentAcademy}
            />
            <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
              <span className="text-slate-500">Applies ONLY while academy membership is active</span>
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
          <TelemetrySlider
            id="wc-clean-streak"
            label="Consecutive Clean Matches (Portal #10 Gate: 6)"
            value={cleanStreak}
            min={0}
            max={12}
            maxInput={50}
            step={1}
            badgeText={`${cleanStreak} / 6`}
            valueAccentClass={cleanStreak >= 6 ? 'text-[#059669]' : 'text-[#D97706]'}
            onChange={setCleanStreak}
          />
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-[#0B1120] p-5 text-white shadow-md">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-cyan-400">
                TARGET PROGRESS · {selectedTarget.label.toUpperCase()}
              </span>
              <Target className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono text-3xl font-bold text-white tabular-nums">
                {metrics.currentTotal.toFixed(2)}
              </span>
              <span className="font-mono text-sm text-cyan-300 tabular-nums">
                / {selectedTarget.target} Target
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
              <div
                data-gsap="progress-bar"
                className={`h-full rounded-full transition-all duration-300 ${
                  metrics.gap === 0
                    ? 'bg-gradient-to-r from-emerald-400 to-cyan-400'
                    : 'bg-gradient-to-r from-cyan-500 to-indigo-500'
                }`}
                style={{ width: `${metrics.progressPct}%` }}
              />
            </div>
            <p className="text-xs text-slate-300">{selectedTarget.desc}</p>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5 font-mono text-xs">
              <span className={metrics.gap === 0 ? 'text-emerald-300 font-bold' : 'text-amber-300 font-bold'}>
                {metrics.gap === 0 ? 'Target Achieved!' : `${metrics.gap.toFixed(2)} ELO Remaining`}
              </span>
              <span className="flex items-center gap-1 text-slate-300">
                <CheckCircle2 className={`h-3.5 w-3.5 ${metrics.forgeUnlocked ? 'text-emerald-400' : 'text-slate-500'}`} aria-hidden="true" />
                <span>Portal #10: {metrics.forgeUnlocked ? 'Unlocked' : 'Locked'}</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="flex flex-col gap-1 rounded-xl border border-sky-200 bg-sky-50/75 p-4">
              <div className="flex items-center justify-between font-mono text-[10px] font-bold text-[#0284C7]">
                <span>VIA 5 ARENAS (RMS)</span>
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
              <div className="font-mono text-xl font-bold text-[#0F172A] tabular-nums">
                +{metrics.perArenaNeeded}
              </div>
              <span className="text-[11px] text-slate-600">Uniform gain across #11–#15</span>
            </div>

            <div className="flex flex-col gap-1 rounded-xl border border-amber-200 bg-amber-50/75 p-4">
              <div className="flex items-center justify-between font-mono text-[10px] font-bold text-[#D97706]">
                <span>VIA CHAMPIONSHIP</span>
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
              <div className="font-mono text-xl font-bold text-[#0F172A] tabular-nums">
                +{metrics.champNeeded}
              </div>
              <span className="text-[11px] text-slate-600">Track #17 gain (at 0.075× weight)</span>
            </div>

            <div className="flex flex-col gap-1 rounded-xl border border-indigo-200 bg-indigo-50/75 p-4">
              <div className="flex items-center justify-between font-mono text-[10px] font-bold text-[#4F46E5]">
                <span>VIA ACADEMY</span>
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
              <div className="font-mono text-xl font-bold text-[#0F172A] tabular-nums">
                +{metrics.academyNeeded}
              </div>
              <span className="text-[11px] text-slate-600">Active Member Academy (at 0.075×)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
