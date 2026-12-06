'use client';

import React, { useState } from 'react';
import { CalendarClock, CheckCircle2, Clock, ShieldAlert } from 'lucide-react';

interface TimelineMode {
  id: 'general' | 'expert' | 'saturday' | 'sunday-mega';
  label: string;
  tracks: string;
  windowLabel: string;
  accent: string;
  badgeClass: string;
  steps: Array<{ time: string; title: string; detail: string }>;
}

const TIMELINE_MODES: TimelineMode[] = [
  {
    id: 'general',
    label: 'Daily & Flagship General',
    tracks: 'Mon–Thu Daily Arena & Fri Flagship Rounds · TRK-05 Live Dec 16–19',
    windowLabel: 'T-30s Pre-Match Contract · T+30m–3h Settle',
    accent: 'text-[#0284C7]',
    badgeClass: 'border-sky-200 bg-sky-50 text-sky-800',
    steps: [
      { time: 'T - 30s', title: 'Pre-Match Contract Lock', detail: 'T-30s Pre-Match Contract Lock (and 5-Min Contract in rapid duels) verifies lineup, segment caps (1200/1800/2400), and Bot Floor guards.' },
      { time: 'T + 30m', title: 'Initial Telemetry Batch', detail: 'Provisional General ELO deltas (with 3–4 contest Provisional Boost & anti-smurfing) stream via Cloudflare Workers across Mon–Thu Daily & Fri Flagship rounds.' },
      { time: 'T + 0m → 3h', title: 'Answer-Key Appeal Window', detail: '3-hour live window handles boundary notation or answer-key edge appeals before final lock.' },
      { time: 'T + 3h', title: 'Weighted (70/30) Lock', detail: 'Tracks #11–#15 recompute Math.round((0.70 × Expert) + (0.30 × General)) and update Track #16 RMS.' },
    ],
  },
  {
    id: 'expert',
    label: 'Expert Proof Mode',
    tracks: 'Tracks #06–#10 · TRK-10 Unlocks Dec 20 · #06–#09 Mid-Jan–Mar 2027',
    windowLabel: 'T+12h Final Settlement',
    accent: 'text-[#4F46E5]',
    badgeClass: 'border-indigo-200 bg-indigo-50 text-indigo-800',
    steps: [
      { time: 'T + 0h', title: 'Proof Writing Lock', detail: 'Deductive Olympiad proofs finalize with 0–7 rubric weight and 2–5 attempt submission decay (TRK-10 unlocks Dec 20, 2026).' },
      { time: 'T + 0h → 6h', title: 'Room-Based "Find the Flaw"', detail: '6-hour peer hacking window adjusts contest points live and shifts TRK-18 post-contest (+/-) without triggering Blackhole flags.' },
      { time: 'T + 6h → 12h', title: 'Server & HQ Arbitration', detail: '6-hour server audit and Chief Arbiter / Prime Sovereign appeal resolution finalizes scores (HQ contributions credit TRK-19 directly).' },
      { time: 'T + 12h', title: 'Expert Track Settled', detail: 'Final Expert ELO locks in, immediately propagating into Weighted (70/30) Arena ELOs (#11–#15) and Track #16.' },
    ],
  },
  {
    id: 'saturday',
    label: 'Sat Special Windows',
    tracks: 'Track #17 · Sat Special Windows & Dec 21–22 BdMO Special Warm-Up',
    windowLabel: 'Seed 0 · 500-Baseline First 6 Contests',
    accent: 'text-[#D97706]',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-800',
    steps: [
      { time: 'Pre-Round', title: 'Seed 0 + 500 Baseline', detail: 'All December 2026 events (incl. Dec 21–22 BdMO Special Warm-Up) run Mixed #05 & custom seasonal only; starting seed is 0 with a 500-baseline provisional calibration for the first 6 contests.' },
      { time: 'Contests #1–#3', title: 'Ramp-Up Convergence', detail: 'Codeforces-style provisional calibration moves Championship ELO smoothly (0 → 118 → 245 → 362).' },
      { time: 'Contests #4–#6', title: 'Provisional Graduation', detail: 'Reverts to standard rating deltas once the solver crosses 500+ or completes 6 contests.' },
      { time: 'Continuous', title: '0.075× Track #16 Feed', detail: '0.075 × Championship ELO feeds continuously into Overall All-Rounder Standing (Public Standings #07).' },
    ],
  },
  {
    id: 'sunday-mega',
    label: 'Periodic Sunday Mega',
    tracks: 'Periodic Sunday Mega Arena Contests · Track #17 & #18 · Portal #10',
    windowLabel: 'Sunday Mega + Zero-GH-Action Live Edge',
    accent: 'text-[#059669]',
    badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    steps: [
      { time: 'Sunday Start', title: 'Sunday Mega Arena Opens', detail: 'Periodic Sunday Mega Arena Contests unify cross-segment competitors under T-30s Pre-Match Contract Lock.' },
      { time: 'Audit Gate', title: 'Total + 1 Audit', detail: 'Portal #10 Arithmo Forge (launching Dec 20, 2026 for 5-pillar authoring) undergoes strict Total + 1 audit with non-monotonic adjustments.' },
      { time: 'T + 12h', title: '98% Firestore Read-Shield', detail: 'Cloudflare Workers + Secret Vault commit verified standings with Zero GitHub Actions in Live Flow.' },
      { time: 'Post-Audit', title: 'World Cup Snapshots', detail: 'Top 128 Annual World Cup leaderboard and Track #16 RMS composite update globally.' },
    ],
  },
];

export function SettlementTimelineExplorer() {
  const [selectedId, setSelectedId] = useState<TimelineMode['id']>('general');
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  const activeMode = TIMELINE_MODES.find((m) => m.id === selectedId) || TIMELINE_MODES[0];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {TIMELINE_MODES.map((m) => {
            const active = m.id === selectedId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setSelectedId(m.id);
                  setActiveStepIdx(0);
                }}
                className={`min-h-[38px] rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-[#0B1120] bg-[#0B1120] text-cyan-300 shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>
        <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold ${activeMode.badgeClass}`}>
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{activeMode.windowLabel}</span>
        </span>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <CalendarClock className={`h-4 w-4 ${activeMode.accent}`} aria-hidden="true" />
            <strong className="font-display text-base text-[#0F172A]">{activeMode.label}</strong>
          </div>
          <span className="font-mono text-xs text-slate-600">{activeMode.tracks}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {activeMode.steps.map((st, idx) => {
            const isActive = activeStepIdx === idx;
            return (
              <button
                key={st.time}
                type="button"
                onClick={() => setActiveStepIdx(idx)}
                className={`flex flex-col gap-2 rounded-xl border p-4 text-left transition-all cursor-pointer ${
                  isActive
                    ? 'border-[#0284C7] bg-white shadow-md ring-2 ring-sky-500/20'
                    : 'border-slate-200 bg-white/80 hover:border-sky-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`font-mono text-xs font-bold ${activeMode.accent}`}>{st.time}</span>
                  {idx === activeMode.steps.length - 1 ? (
                    <CheckCircle2 className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                  ) : (
                    <ShieldAlert className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  )}
                </div>
                <div className="font-display text-sm font-bold text-[#0F172A]">{st.title}</div>
                <p className="text-xs leading-relaxed text-[#475569]">{st.detail}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-[11px] text-[#475569]">
          <span>
            <strong className="text-[#0F172A]">Edge Stack:</strong> GitHub Pages + Cloudflare Workers
            + Firebase · Zero GitHub Actions in Live Flow
          </span>
          <span>
            <strong className="text-[#0284C7]">Shield:</strong> Cloudflare Worker Secret Vault ·
            98% Firestore Read-Shield
          </span>
        </div>
      </div>
    </div>
  );
}
