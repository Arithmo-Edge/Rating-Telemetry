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
    label: 'Weekly General Mode',
    tracks: 'Tracks #01–#05 · TRK-05 Live V1.0 Dec 16–19 · #01–#04 Mid-Jan–Mar 2027',
    windowLabel: 'T+30m to T+3h Gradual Settlement',
    accent: 'text-[#0284C7]',
    badgeClass: 'border-sky-200 bg-sky-50 text-sky-800',
    steps: [
      { time: 'T + 0m', title: 'Contest / Duel Closes', detail: 'Automated verification locks responses across 2–10p Arena Duels (1–120m), 15-min URL Direct Rival, or 12 Shadow Bots.' },
      { time: 'T + 30m', title: 'Initial Telemetry Batch', detail: 'Provisional General ELO deltas stream as automated answer-key checksums settle (#05 Mixed live Dec 16–19; #01–#04 Mid-Jan–Mar 2027).' },
      { time: 'T + 0m → 3h', title: 'Answer-Key Appeal Window', detail: '3-hour live window handles boundary notation or answer-key edge appeals before final lock.' },
      { time: 'T + 3h', title: 'Arena ELO & Segment Update', detail: 'Track #11–#15 Arena ELO recomputes (0.70 × Expert) + (0.30 × General) and checks segment caps (1200/1800/2400).' },
    ],
  },
  {
    id: 'expert',
    label: 'Weekly Expert Mode',
    tracks: 'Tracks #06–#10 · TRK-10 Unlocks Dec 20 · #06–#09 Mid-Jan–Mar 2027',
    windowLabel: 'T+12h Final Settlement',
    accent: 'text-[#4F46E5]',
    badgeClass: 'border-indigo-200 bg-indigo-50 text-indigo-800',
    steps: [
      { time: 'T + 0h', title: 'Proof Writing Lock', detail: 'Deductive Olympiad proofs finalize with 0–7 rubric weight and 2–5 attempt submission decay (TRK-10 unlocks Dec 20, 2026).' },
      { time: 'T + 0h → 6h', title: 'Room-Based "Find the Flaw"', detail: '6-hour peer hacking window awards hacking bonuses/penalties for rigorous flaw detection.' },
      { time: 'T + 6h → 12h', title: 'Server & HQ Arbitration', detail: '6-hour server audit and Chief Arbiter / Prime Sovereign appeal resolution finalizes scores.' },
      { time: 'T + 12h', title: 'Expert Track Settled', detail: 'Final Expert ELO locks in, immediately propagating into Weighted Arena ELOs (#11–#15) and Track #16.' },
    ],
  },
  {
    id: 'saturday',
    label: 'Saturday Championships',
    tracks: 'Track #17 · Dec 21–22 BdMO Special Warm-Up Championship (Mixed #05 Only)',
    windowLabel: '0 Visible / 500 Backend Seed Calibration',
    accent: 'text-[#D97706]',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-800',
    steps: [
      { time: 'Pre-Round', title: 'Invisible 500 Seed Engine', detail: 'All December 2026 events (incl. Dec 21–22 BdMO Special Warm-Up) run Mixed #05 & custom seasonal only; frontend shows 0 vs 500 backend seed.' },
      { time: 'Contests #1–#3', title: 'Ramp-Up Convergence', detail: 'Consistent performance moves visible Championship ELO smoothly (0 → 118 → 245 → 362).' },
      { time: 'Contests #4–#6', title: 'Full 500-Seed Parity', detail: 'Transition step 448 → 510 → 564 locks true flagship tournament calibration after 6 rounds.' },
      { time: 'Continuous', title: '35% Track #16 Cross-Feed', detail: '0.35 × Championship ELO feeds continuously into Overall All-Rounder Standing (Public Standings #07).' },
    ],
  },
  {
    id: 'sunday-mega',
    label: 'Sunday Mega Contests',
    tracks: 'Track #17 & Track #18 · The Infinite Gauntlet · Portal #10 Dec 20',
    windowLabel: 'Sunday Mega + Gemini Total + 1 Audit',
    accent: 'text-[#059669]',
    badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    steps: [
      { time: 'Sunday Start', title: 'The Infinite Gauntlet Opens', detail: 'Periodic flagship Sunday Mega contest draws cross-segment competitors into unified Mixed (#05) & seasonal rooms.' },
      { time: 'Audit Gate', title: 'Gemini Total + 1 Audit', detail: 'Portal #10 Arithmo Forge (launching Dec 20, 2026 for 5-pillar authoring) undergoes strict Total + 1 audit; invalid problems incur minor Track #18 deduction.' },
      { time: 'T + 12h', title: 'Segment & Clean Streak Sync', detail: 'Verified clean finishes advance the 6 consecutive clean match counter for HQ and Forge gates.' },
      { time: 'Post-Audit', title: 'Leaderboard Snapshots', detail: 'Top 128 Annual World Cup leaderboard and Track #16 composite reflect verified Mega results.' },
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
      </div>
    </div>
  );
}
