'use client';

import React, { useMemo, useState } from 'react';
import { Flame, Scale, ShieldCheck, TrendingDown, TrendingUp } from 'lucide-react';
import {
  SEGMENT_RATING_CAPS,
  computeExpectedScore,
  resolveDivision,
} from '@/data/telemetry-registry';
import { TelemetrySlider } from '@/components/ui/TelemetrySlider';
import { CardSparkVisual } from '@/components/ui/TelemetryVisuals';

type ContestMode = 'general' | 'expert';
type MatchOutcome = 1 | 0.5 | 0;

export function HeadToHeadEloCalculator() {
  const [solverElo, setSolverElo] = useState<number>(1480);
  const [opponentElo, setOpponentElo] = useState<number>(1620);
  const [mode, setMode] = useState<ContestMode>('general');
  const [outcome, setOutcome] = useState<MatchOutcome>(1);
  const [provisional, setProvisional] = useState<boolean>(false);

  const calc = useMemo(() => {
    const expected = computeExpectedScore(solverElo, opponentElo);
    const baseK = mode === 'general' ? 24 : 32;
    const kFactor = provisional ? baseK * 2 : baseK;
    const delta = Number((kFactor * (outcome - expected)).toFixed(1));
    const newElo = Math.max(0, Number((solverElo + delta).toFixed(1)));
    const prevSegment = resolveDivision(solverElo, SEGMENT_RATING_CAPS);
    const nextSegment = resolveDivision(newElo, SEGMENT_RATING_CAPS);
    const promoted = nextSegment.min > prevSegment.min;

    return {
      expectedPct: expected * 100,
      opponentPct: (1 - expected) * 100,
      kFactor,
      delta,
      newElo,
      prevSegment,
      nextSegment,
      promoted,
      settlement: mode === 'general' ? 'T+30m to T+3h (3h Answer-Key Appeal)' : 'T+12h (6h Hacking + 6h Arbitration)',
    };
  }, [solverElo, opponentElo, mode, outcome, provisional]);

  const applyPreset = (s: number, o: number, m: ContestMode, res: MatchOutcome, prov: boolean) => {
    setSolverElo(s);
    setOpponentElo(o);
    setMode(m);
    setOutcome(res);
    setProvisional(prov);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Quick Match Scenarios */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => applyPreset(1480, 1620, 'general', 1, false)}
            className="min-h-[36px] rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 transition-colors hover:border-sky-400 hover:bg-sky-100 cursor-pointer whitespace-nowrap"
          >
            Upset Duel Win
          </button>
          <button
            type="button"
            onClick={() => applyPreset(1780, 1840, 'expert', 1, true)}
            className="min-h-[36px] rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-800 transition-colors hover:border-indigo-400 hover:bg-indigo-100 cursor-pointer whitespace-nowrap"
          >
            Provisional Promotion Break
          </button>
          <button
            type="button"
            onClick={() => applyPreset(1920, 1640, 'expert', 0, false)}
            className="min-h-[36px] rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 transition-colors hover:border-amber-400 hover:bg-amber-100 cursor-pointer whitespace-nowrap"
          >
            High-Seed Loss Risk
          </button>
        </div>
        <span className="font-mono text-xs text-slate-500">
          K-Factor Active: <strong className="text-[#0F172A]">K = {calc.kFactor}</strong>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-6 items-start">
        {/* Left: Match Parameter Controls */}
        <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-slate-50/75 p-5">
          <TelemetrySlider
            id="h2h-solver-elo"
            label="Solver Pre-Match ELO"
            value={solverElo}
            min={0}
            max={3200}
            maxInput={4000}
            step={10}
            badgeText={calc.prevSegment.name}
            valueAccentClass="text-[#0284C7]"
            onChange={setSolverElo}
          />

          <TelemetrySlider
            id="h2h-opp-elo"
            label="Opponent / Room Average ELO"
            value={opponentElo}
            min={0}
            max={3200}
            maxInput={4000}
            step={10}
            badgeText={resolveDivision(opponentElo, SEGMENT_RATING_CAPS).name}
            valueAccentClass="text-[#4F46E5]"
            onChange={setOpponentElo}
          />

          {/* Contest Mode Selector */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-[#0F172A]">Contest Mode &amp; Settlement Window</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setMode('general')}
                className={`flex flex-col items-start gap-0.5 rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                  mode === 'general'
                    ? 'border-[#0284C7] bg-sky-50 text-[#0F172A] shadow-xs'
                    : 'border-slate-200 bg-white text-[#475569] hover:border-sky-300'
                }`}
              >
                <span className="font-mono text-xs font-bold text-[#0284C7]">General Mode</span>
                <span className="text-[11px] text-slate-600">Speed &amp; Duels · T+30m–3h</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('expert')}
                className={`flex flex-col items-start gap-0.5 rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                  mode === 'expert'
                    ? 'border-[#4F46E5] bg-indigo-50 text-[#0F172A] shadow-xs'
                    : 'border-slate-200 bg-white text-[#475569] hover:border-indigo-300'
                }`}
              >
                <span className="font-mono text-xs font-bold text-[#4F46E5]">Expert Mode</span>
                <span className="text-[11px] text-slate-600">0–7 Rubric · T+12h Hack</span>
              </button>
            </div>
          </div>

          {/* Match Outcome + Provisional Boost Toggle */}
          <div className="grid grid-cols-1 sm:grid-cols-[1.2fr_0.8fr] gap-3">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-[#0F172A]">Match Outcome</span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { val: 1 as MatchOutcome, label: 'Win (1.0)', active: 'border-emerald-500 bg-emerald-600 text-white' },
                  { val: 0.5 as MatchOutcome, label: 'Draw (0.5)', active: 'border-amber-500 bg-amber-500 text-white' },
                  { val: 0 as MatchOutcome, label: 'Loss (0.0)', active: 'border-rose-500 bg-rose-600 text-white' },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => setOutcome(opt.val)}
                    className={`min-h-[40px] rounded-lg border px-2 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      outcome === opt.val
                        ? opt.active
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-[#0F172A]">Calibration (First 3–4 Contests)</span>
              <button
                type="button"
                onClick={() => setProvisional((p) => !p)}
                aria-pressed={provisional}
                className={`flex min-h-[40px] items-center justify-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  provisional
                    ? 'border-amber-500 bg-amber-50 text-amber-800'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300'
                }`}
              >
                <Flame className={`h-3.5 w-3.5 ${provisional ? 'text-amber-600' : 'text-slate-400'}`} aria-hidden="true" />
                <span>{provisional ? 'Provisional 2× K (#1–#4)' : 'Standard K'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Color-Coded Telemetry Output & Animated Probability Gauge */}
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {/* Win Probability Card */}
            <div className="flex flex-col gap-1.5 rounded-xl border border-sky-200 bg-gradient-to-br from-sky-50 to-white p-4 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold text-[#0284C7]">WIN PROBABILITY</span>
                <Scale className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
              </div>
              <div className="font-mono text-3xl font-bold text-[#0F172A] tabular-nums">
                {calc.expectedPct.toFixed(1)}%
              </div>
              <span className="text-[11px] text-slate-600">Expected score E = {(calc.expectedPct / 100).toFixed(3)}</span>
            </div>

            {/* Exact ELO Delta Card */}
            <div
              className={`flex flex-col gap-1.5 rounded-xl border p-4 shadow-xs ${
                calc.delta > 0
                  ? 'border-emerald-200 bg-gradient-to-br from-emerald-50 to-white'
                  : calc.delta < 0
                    ? 'border-rose-200 bg-gradient-to-br from-rose-50 to-white'
                    : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-[11px] font-semibold ${
                    calc.delta > 0 ? 'text-[#059669]' : calc.delta < 0 ? 'text-rose-600' : 'text-slate-600'
                  }`}
                >
                  EXACT ELO DELTA
                </span>
                {calc.delta >= 0 ? (
                  <TrendingUp className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-rose-600" aria-hidden="true" />
                )}
              </div>
              <div
                className={`font-mono text-3xl font-bold tabular-nums ${
                  calc.delta > 0 ? 'text-[#059669]' : calc.delta < 0 ? 'text-rose-600' : 'text-[#0F172A]'
                }`}
              >
                {calc.delta > 0 ? '+' : ''}
                {calc.delta.toFixed(1)}
              </div>
              <span className="text-[11px] text-slate-600">
                {calc.delta > 0 ? 'Gain settled' : calc.delta < 0 ? 'Rating deduction' : 'Neutral parity'}
              </span>
            </div>

            {/* Post-Match New Rating Card */}
            <div className="flex flex-col gap-1.5 rounded-xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-white p-4 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold text-[#4F46E5]">POST-MATCH ELO</span>
                <ShieldCheck className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
              </div>
              <div className="font-mono text-3xl font-bold text-[#0F172A] tabular-nums">
                {calc.newElo.toFixed(1)}
              </div>
              <span className="font-mono text-[11px] font-semibold text-[#4F46E5]">
                {calc.promoted ? `Promoted → ${calc.nextSegment.name}!` : `Segment: ${calc.nextSegment.name}`}
              </span>
            </div>
          </div>

          {/* Animated Probability Gauge Bar */}
          <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-[#0F172A]">
                PRE-MATCH WIN EXPECTATION GAUGE
              </span>
              <CardSparkVisual variant="orbit" accent="cyan" />
            </div>

            <div className="flex h-4 w-full overflow-hidden rounded-full bg-slate-100 border border-slate-200">
              <div
                className="h-full bg-gradient-to-r from-[#0284C7] via-[#06B6D4] to-[#059669] transition-all duration-300"
                style={{ width: `${Math.max(4, Math.min(96, calc.expectedPct))}%` }}
              />
              <div
                className="h-full bg-gradient-to-r from-[#4F46E5] to-indigo-400 transition-all duration-300"
                style={{ width: `${Math.max(4, Math.min(96, calc.opponentPct))}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs tabular-nums">
              <span className="text-[#0284C7] font-semibold">
                Solver ({solverElo}): {calc.expectedPct.toFixed(1)}%
              </span>
              <span className="text-[#4F46E5] font-semibold">
                Opponent ({opponentElo}): {calc.opponentPct.toFixed(1)}%
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2.5 font-mono text-[11px] text-slate-600">
              <span>Formula: Δ = K × (S − E) = {calc.kFactor} × ({outcome} − {(calc.expectedPct / 100).toFixed(3)})</span>
              <span className="text-[#0284C7] font-semibold">{calc.settlement}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
