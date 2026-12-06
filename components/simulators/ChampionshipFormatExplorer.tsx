'use client';

import React, { useMemo, useState } from 'react';
import { Award, ShieldCheck, Trophy } from 'lucide-react';
import { TelemetrySlider } from '@/components/ui/TelemetrySlider';

export function ChampionshipFormatExplorer() {
  const [eventMode, setEventMode] = useState<'national' | 'mega'>('national');
  const [champElo, setChampElo] = useState<number>(564);
  const [cleanSubmissions, setCleanSubmissions] = useState<number>(4);

  const stats = useMemo(() => {
    const allRounderFeed = Number((champElo * 0.075).toFixed(2));
    const seedDelta = champElo - 500;
    const isAboveSeed = seedDelta >= 0;
    return {
      allRounderFeed,
      seedDelta,
      isAboveSeed,
      eventTitle:
        eventMode === 'national'
          ? 'Saturday Special Windows (Dec 21–22 BdMO Special Warm-Up · Mixed #05 Only)'
          : 'Periodic Sunday Mega Arena Contests (The Infinite Gauntlet)',
      auditSummary:
        eventMode === 'national'
          ? 'Actual starting seed is 0, while the backend applies a Codeforces-style 500-baseline provisional calibration for the first 6 contests (reverting to standard rating deltas once crossing 500+ or completing 6 contests).'
          : 'Periodic Sunday Mega gauntlet paired with Gemini Total + 1 audits for Portal #10 Arithmo Forge (launching Dec 20, 2026 for 5-pillar problem authoring ahead of major contests).',
    };
  }, [champElo, eventMode]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => setEventMode('national')}
          className={`min-h-[40px] rounded-xl border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            eventMode === 'national'
              ? 'border-[#0B1120] bg-[#0B1120] text-amber-300 shadow-xs'
              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-300'
          }`}
        >
          National &amp; Dec 21–22 BdMO Special Warm-Up
        </button>
        <button
          type="button"
          onClick={() => setEventMode('mega')}
          className={`min-h-[40px] rounded-xl border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            eventMode === 'mega'
              ? 'border-[#0B1120] bg-[#0B1120] text-cyan-300 shadow-xs'
              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-300'
          }`}
        >
          Sunday Mega · The Infinite Gauntlet
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-slate-50/75 p-5">
          <div className="font-mono text-xs font-bold text-[#D97706]">{stats.eventTitle}</div>
          <p className="text-sm text-[#475569]">{stats.auditSummary}</p>

          <TelemetrySlider
            id="champ-fmt-elo"
            label="Simulated Track #17 Championship ELO"
            value={champElo}
            min={0}
            max={2000}
            maxInput={3500}
            step={10}
            valueAccentClass="text-[#D97706]"
            onChange={setChampElo}
          />

          <TelemetrySlider
            id="champ-fmt-subs"
            label="Solved / Audited Flagship Problems"
            value={cleanSubmissions}
            min={0}
            max={8}
            maxInput={12}
            step={1}
            valueAccentClass="text-[#0284C7]"
            onChange={setCleanSubmissions}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/60 p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#B45309]">TRACK #16 CROSS-FEED</span>
              <Trophy className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
            </div>
            <div className="font-mono text-3xl font-bold text-[#0F172A] tabular-nums">
              +{stats.allRounderFeed.toFixed(2)}
            </div>
            <p className="text-xs text-[#475569]">
              Exact 0.075× multiplier (<span className="font-mono font-semibold">0.075 × {champElo}</span>) propagating directly into Track #16 Overall All-Rounder ELO.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-2 rounded-xl border border-indigo-200 bg-indigo-50/60 p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#4F46E5]">VS 500 BACKEND SEED</span>
              <Award className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
            </div>
            <div
              className={`font-mono text-3xl font-bold tabular-nums ${
                stats.isAboveSeed ? 'text-[#059669]' : 'text-[#D97706]'
              }`}
            >
              {stats.seedDelta >= 0 ? '+' : ''}
              {stats.seedDelta}
            </div>
            <p className="text-xs text-[#475569]">
              {stats.isAboveSeed
                ? 'Above invisible 500 backend expectation seed.'
                : 'Converging upward toward the 500 expectation parity line.'}
            </p>
          </div>

          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-[#059669] shrink-0" aria-hidden="true" />
              <div className="text-xs text-[#475569]">
                <strong className="text-[#0F172A]">Sunday Mega Total + 1 Audit Check:</strong>{' '}
                {cleanSubmissions} verified problems ready without Forge invalidation penalties.
              </div>
            </div>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-800 whitespace-nowrap">
              Audit Status: Clean
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
