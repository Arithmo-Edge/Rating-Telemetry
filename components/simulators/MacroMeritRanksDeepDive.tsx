'use client';

import React, { useState } from 'react';
import {
  Award,
  Check,
  Copy,
  Crown,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import {
  ACADEMY_DIVISIONS,
  ACADEMY_MEMBER_RANK_TIERS,
  ALL_ROUNDER_RANK_TIERS,
  CHAMPIONSHIP_RANK_TIERS,
  CONTRIBUTION_RANK_TIERS,
  HQ_MERIT_LADDER,
} from '@/data/telemetry-registry';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useToast } from '@/components/ui/ToastProvider';

export function MacroMeritRanksDeepDive() {
  const { copyText } = useToast();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyFormula = async (id: string, formula: string) => {
    await copyText(formula, 'Copied formula to clipboard');
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="flex flex-col gap-10">
      {/* MODULE 06 — OVERALL ALL-ROUNDER ELO (TRACK #16) */}
      <section
        id="all-rounder-ranks"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <SectionHeading
          id="all-rounder-ranks"
          title="Module 06 · Overall All-Rounder ELO (Track #16 · 10 Tiers)"
          lead="Global unified Olympiad standing aggregating all 5 Core Weighted Arena ELOs plus Championship and Member Academy cross-feeds, governing 1500+ Arithmo Forge authoring and Top 128 Annual World Cup qualification."
        />

        {/* Sub-Section 6A: Formula & Global Aggregation Mechanics */}
        <div className="flex flex-col gap-4 rounded-xl border border-slate-800 bg-[#0B1120] p-5 text-white shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
              SUB-SECTION 6A · RMS FORMULA &amp; GLOBAL AGGREGATION MECHANICS (SEED 240.00)
            </span>
            <button
              type="button"
              onClick={() =>
                copyFormula(
                  'track16',
                  'TRK-16 = round(240 + sqrt(sum(max(0, Arena_ELO_i - 60)^2 for i in 1..5) / 5) + 0.075 * (Championship_ELO + Active_Member_Academy_ELO), 2)',
                )
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                copiedId === 'track16'
                  ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-300'
                  : 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300 hover:border-cyan-300 hover:text-white'
              }`}
            >
              {copiedId === 'track16' ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copiedId === 'track16' ? 'Copied Formula' : 'Copy Formula'}</span>
            </button>
          </div>

          <div className="rounded-lg border border-cyan-500/35 bg-[#111827] px-4 py-3 font-mono text-xs sm:text-sm font-bold text-cyan-300">
            TRK-16 = round(240 + sqrt(Σ(max(0, Arena_ELOᵢ − 60)²) / 5) + 0.075 ×
            (Championship_ELO + Active_Member_Academy_ELO), 2)
          </div>

          <p className="text-sm leading-relaxed text-slate-300">
            Initializes at <strong className="font-mono text-emerald-300">240.00</strong> when all 5
            Weighted (70/30) Arena ELOs (#11–#15) are at baseline{' '}
            <span className="font-mono text-cyan-300">60</span>. Combines Root Mean Square mastery
            above 60 with Championship ELO (<span className="font-mono text-amber-300">0.075×</span>)
            and Active Member Academy ELO (
            <span className="font-mono text-violet-300">0.075×</span>, freezes immediately on
            leaving or removal). Non-monotonic; governs Top 128 World Cup qualification.
          </p>
        </div>

        {/* Sub-Section 6B: Detailed 10-Tier Mathematical Rank Breakdown */}
        <div className="flex flex-col gap-3">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
            SUB-SECTION 6B · DETAILED 10-TIER ALL-ROUNDER RANK BREAKDOWN
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ALL_ROUNDER_RANK_TIERS.map((tier, idx) => {
              const isForge = tier.title === 'Forge Conjecturist';
              const isApex = tier.title === 'Absolute Continuum';
              return (
                <div
                  key={tier.title}
                  className={`flex flex-col justify-between gap-2.5 rounded-xl border p-4 transition-colors ${
                    isApex
                      ? 'md:col-span-2 border-amber-400 bg-gradient-to-r from-[#0B1120] via-[#111C35] to-[#1E1B4B] text-white shadow-md'
                      : isForge
                        ? 'border-emerald-400 bg-gradient-to-br from-emerald-50 via-white to-teal-50/70 shadow-sm'
                        : 'border-slate-200 bg-slate-50/70 hover:border-sky-300'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums ${
                        isApex
                          ? 'border-amber-400/60 bg-amber-500/20 text-amber-300'
                          : isForge
                            ? 'border-emerald-300 bg-emerald-100 text-[#059669]'
                            : 'border-sky-300 bg-sky-50 text-[#0284C7]'
                      }`}
                    >
                      {isApex && <Crown className="h-3.5 w-3.5" aria-hidden="true" />}
                      {tier.band} ELO
                    </span>
                    <span
                      className={`font-mono text-[11px] font-semibold ${
                        isApex ? 'text-cyan-300' : 'text-slate-500'
                      }`}
                    >
                      Tier {String(idx + 1).padStart(2, '0')} / 10
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <h4
                      className={`font-display text-lg font-bold ${
                        isApex ? 'text-amber-200' : 'text-[#0F172A]'
                      }`}
                    >
                      {tier.title}
                    </h4>
                    {isForge && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400 bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#059669]">
                        <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                        <span>1500+ Arithmo Forge Problem Authoring Gate</span>
                      </span>
                    )}
                    {isApex && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/60 bg-amber-500/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-300">
                        <Trophy className="h-3 w-3" aria-hidden="true" />
                        <span>Pinnacle World Cup Seed</span>
                      </span>
                    )}
                  </div>

                  <p
                    className={`text-sm leading-relaxed ${
                      isApex ? 'text-slate-200' : 'text-[#475569]'
                    }`}
                  >
                    {tier.significance}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MODULE 07 — CHAMPIONSHIP ELO (TRACK #17) */}
      <section
        id="championship-ranks"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <SectionHeading
          id="championship-ranks"
          title="Module 07 · Championship ELO (Track #17 · 8 Tiers)"
          lead="Saturday Special Windows, Seasonal Championships, and Periodic Sunday Mega Arena Contests starting at Seed 0 with a backend 500-baseline provisional calibration for the first 6 contests."
        />

        {/* Sub-Section 7A */}
        <div className="flex flex-col gap-4 rounded-xl border border-slate-800 bg-[#0B1120] p-5 text-white shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-400">
              SUB-SECTION 7A · SEED 0 &amp; 500-BASELINE PROVISIONAL CALIBRATION
            </span>
            <button
              type="button"
              onClick={() =>
                copyFormula(
                  'track17',
                  'Championship ELO: Actual Starting Seed 0 · Backend 500-baseline provisional calibration for first 6 contests · Feeds 0.075 * Championship ELO into Track #16',
                )
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                copiedId === 'track17'
                  ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-300'
                  : 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300 hover:border-cyan-300 hover:text-white'
              }`}
            >
              {copiedId === 'track17' ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copiedId === 'track17' ? 'Copied Formula' : 'Copy Formula'}</span>
            </button>
          </div>

          <div className="rounded-lg border border-amber-400/35 bg-[#111827] px-4 py-3 font-mono text-sm sm:text-base font-bold text-amber-300">
            Actual Seed: 0 (Backend 500-Baseline First 6 Contests) · All-Rounder Feed = 0.075 ×
            Championship ELO
          </div>

          <p className="text-sm leading-relaxed text-slate-300">
            Non-monotonic Championship ELO starts at actual seed{' '}
            <strong className="font-mono text-cyan-300">0</strong> while the backend applies a
            Codeforces-style{' '}
            <strong className="font-mono text-amber-300">500-baseline provisional calibration</strong>{' '}
            for the opening <strong className="text-white">6 contests</strong>, reverting to standard
            rating deltas once the solver crosses 500+ or completes 6 contests. Feeds{' '}
            <strong className="font-mono text-emerald-300">0.075×</strong> into Track #16.
          </p>
        </div>

        {/* Sub-Section 7B */}
        <div className="flex flex-col gap-3">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D97706]">
            SUB-SECTION 7B · DETAILED 8-TIER CHAMPIONSHIP RANK BREAKDOWN
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {CHAMPIONSHIP_RANK_TIERS.map((tier, idx) => {
              const isApex = tier.title === 'Omega Olympiad Apex';
              const isStochastic = tier.band === 'Rounds 1–6';
              return (
                <div
                  key={tier.title}
                  className={`flex flex-col justify-between gap-2.5 rounded-xl border p-4 transition-colors ${
                    isApex
                      ? 'border-amber-400 bg-gradient-to-br from-[#0B1120] via-[#111C35] to-[#2E1A0B] text-white shadow-md'
                      : isStochastic
                        ? 'border-sky-300 bg-sky-50/75'
                        : 'border-slate-200 bg-slate-50/70 hover:border-amber-300'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-xs font-bold tabular-nums ${
                        isApex
                          ? 'border-amber-400/60 bg-amber-500/20 text-amber-300'
                          : isStochastic
                            ? 'border-sky-300 bg-white text-[#0284C7]'
                            : 'border-amber-300 bg-amber-50 text-amber-800'
                      }`}
                    >
                      {isApex && <Crown className="h-3 w-3" aria-hidden="true" />}
                      {tier.band}
                    </span>
                    <span
                      className={`font-mono text-[11px] font-semibold ${
                        isApex ? 'text-amber-300' : 'text-slate-500'
                      }`}
                    >
                      #{idx + 1} / 8
                    </span>
                  </div>

                  <h4
                    className={`font-display text-base font-bold ${
                      isApex ? 'text-amber-200' : 'text-[#0F172A]'
                    }`}
                  >
                    {tier.title}
                  </h4>

                  <p
                    className={`text-xs leading-relaxed ${
                      isApex ? 'text-slate-200' : 'text-[#475569]'
                    }`}
                  >
                    {tier.significance}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MODULE 08 — CONTRIBUTION ELO (TRACK #18) */}
      <section
        id="contribution-ranks"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <SectionHeading
          id="contribution-ranks"
          title="Module 08 · Contribution ELO (Track #18 · 7 Tiers)"
          lead="General-members-only non-monotonic track (mutually exclusive with Track #19), linking Portal #11 Blog-to-Lab, Official KaTeX Study Guidebook, Portal #10 Arithmo Forge, Find-the-Flaw post-contest outcomes, and Wallet rewards."
        />

        {/* Sub-Section 8A */}
        <div className="flex flex-col gap-4 rounded-xl border border-slate-800 bg-[#0B1120] p-5 text-white shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
              SUB-SECTION 8A · GENERAL MEMBERS ONLY · NON-MONOTONIC MECHANICS (SEED 0)
            </span>
            <button
              type="button"
              onClick={() =>
                copyFormula(
                  'track18',
                  'Contribution ELO (General Members Only · Non-Monotonic, Seed 0) = +5 Blog + 2 Guide + Forge + +/- Find-the-Flaw Post-Contest (No Blackhole) + (0.10 * Active Academy ELO)',
                )
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                copiedId === 'track18'
                  ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-300'
                  : 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300 hover:border-cyan-300 hover:text-white'
              }`}
            >
              {copiedId === 'track18' ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copiedId === 'track18' ? 'Copied Formula' : 'Copy Formula'}</span>
            </button>
          </div>

          <div className="rounded-lg border border-cyan-500/35 bg-[#111827] px-4 py-3 font-mono text-sm sm:text-base font-bold text-cyan-300">
            TRK-18 (General Only · Excl. TRK-19) = +5 Blog + 2 Guidebook + Forge + +/- Find-the-Flaw
            Hacks + (0.10 × Active Academy ELO)
          </div>

          <p className="text-sm leading-relaxed text-slate-300">
            Starts at <strong className="font-mono text-cyan-300">0</strong> for general members
            only (mutually exclusive with TRK-19) and unlocks Free Arithmo Wallet credits at{' '}
            <strong className="font-mono text-emerald-300">+50, +100, +250, and +500</strong>.
            Non-monotonic: during contests &apos;Find the Flaw&apos; hacks affect contest points,
            and post-contest outcomes increase TRK-18 on valid hacks and decrease it on failed hacks
            without triggering Blackhole flags.
          </p>
        </div>

        {/* Sub-Section 8B */}
        <div className="flex flex-col gap-3">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
            SUB-SECTION 8B · DETAILED 7-TIER ACADEMIC RANK BREAKDOWN
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONTRIBUTION_RANK_TIERS.map((tier, idx) => {
              const isFellow = tier.band === '800+';
              const isForgeSmith = tier.band === '150–299';
              return (
                <div
                  key={tier.title}
                  className={`flex flex-col justify-between gap-2.5 rounded-xl border p-4 transition-colors ${
                    isFellow
                      ? 'md:col-span-2 lg:col-span-2 border-indigo-400 bg-gradient-to-r from-[#0B1120] via-[#111C35] to-[#1E1B4B] text-white shadow-md'
                      : isForgeSmith
                        ? 'border-emerald-300 bg-emerald-50/60'
                        : 'border-slate-200 bg-slate-50/70 hover:border-sky-300'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-xs font-bold tabular-nums ${
                        isFellow
                          ? 'border-cyan-400/50 bg-cyan-500/20 text-cyan-300'
                          : isForgeSmith
                            ? 'border-emerald-300 bg-white text-[#059669]'
                            : 'border-sky-300 bg-sky-50 text-[#0284C7]'
                      }`}
                    >
                      {tier.band} ELO
                    </span>
                    <span
                      className={`font-mono text-[11px] font-semibold ${
                        isFellow ? 'text-indigo-200' : 'text-slate-500'
                      }`}
                    >
                      Tier {idx + 1} / 7
                    </span>
                  </div>

                  <h4
                    className={`font-display text-base font-bold ${
                      isFellow ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {tier.title}
                  </h4>

                  <p
                    className={`text-xs leading-relaxed ${
                      isFellow ? 'text-slate-200' : 'text-[#475569]'
                    }`}
                  >
                    {tier.significance}
                  </p>

                  {tier.gateOrPerk && (
                    <div
                      className={`mt-1 inline-flex w-fit items-center gap-1 rounded border px-2 py-0.5 font-mono text-[10px] font-semibold ${
                        isFellow
                          ? 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300'
                          : 'border-emerald-300 bg-emerald-50 text-[#059669]'
                      }`}
                    >
                      {tier.gateOrPerk}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MODULE 09 — HQ MERIT ELO (TRACK #19) */}
      <section
        id="hq-merit-ranks"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <SectionHeading
          id="hq-merit-ranks"
          title="Module 09 · HQ Merit ELO (Track #19 · 5 Officer Tiers)"
          lead="HQ staff-only dynamic non-monotonic governance track (mutually exclusive with Track #18; HQ contributions credit TRK-19 directly). System can slash TRK-19 for poor problem-setting or abuse of power; ONLY the Prime Sovereign promotes, demotes, or expels."
        />

        {/* Sub-Section 9A */}
        <div className="flex flex-col gap-4 rounded-xl border border-slate-800 bg-[#0B1120] p-5 text-white shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-300">
              SUB-SECTION 9A · MUTUAL EXCLUSION &amp; DYNAMIC HQ GOVERNANCE (SEED 100)
            </span>
            <button
              type="button"
              onClick={() =>
                copyFormula(
                  'track19',
                  'HQ Merit ELO (HQ Staff Only · Excl. TRK-18): Starts at 100 · HQ contributions credit TRK-19 directly · Non-monotonic system slashes · Prime Sovereign only promotes/demotes/expels',
                )
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                copiedId === 'track19'
                  ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-300'
                  : 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300 hover:border-cyan-300 hover:text-white'
              }`}
            >
              {copiedId === 'track19' ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copiedId === 'track19' ? 'Copied Formula' : 'Copy Formula'}</span>
            </button>
          </div>

          <div className="rounded-lg border border-indigo-400/35 bg-[#111827] px-4 py-3 font-mono text-sm sm:text-base font-bold text-indigo-300">
            Track #19 HQ Merit ELO (HQ Staff Only · No TRK-18) = 100 Seed + Direct HQ
            Contributions − System Slashes · 5-Tier Ladder
          </div>

          <p className="text-sm leading-relaxed text-slate-300">
            Mutual Exclusion enforces strict role separation: HQ staff hold{' '}
            <strong className="font-mono text-indigo-300">TRK-19</strong> only (no TRK-18; HQ
            contributions credit TRK-19 directly starting at 100). Non-monotonic: the system can
            slash TRK-19 for poor problem-setting or abuse of power, while ONLY the{' '}
            <strong className="text-white">Prime Sovereign</strong> promotes, demotes, or expels HQ
            members.
          </p>
        </div>

        {/* Sub-Section 9B: Exact 5 Canonical HQ Officer Merit Ladder Tiers */}
        <div className="flex flex-col gap-3">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
            SUB-SECTION 9B · DETAILED 5-TIER HQ OFFICER MERIT LADDER
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {HQ_MERIT_LADDER.map((tier, idx) => {
              const isSovereign = idx === HQ_MERIT_LADDER.length - 1;
              return (
                <div
                  key={tier.tier}
                  className={`flex flex-col justify-between gap-3 rounded-xl border p-5 transition-colors ${
                    isSovereign
                      ? 'md:col-span-2 lg:col-span-2 border-amber-400 bg-gradient-to-r from-[#0B1120] via-[#111C35] to-[#1E1B4B] text-white shadow-md'
                      : 'border-slate-200 bg-slate-50/75 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-xs font-bold ${
                        isSovereign
                          ? 'border-amber-400/60 bg-amber-500/20 text-amber-300'
                          : 'border-indigo-300 bg-indigo-50 text-[#4F46E5]'
                      }`}
                    >
                      {isSovereign && <Crown className="h-3.5 w-3.5" aria-hidden="true" />}
                      {tier.threshold}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                        isSovereign
                          ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                          : 'border-emerald-300 bg-emerald-50 text-[#059669]'
                      }`}
                    >
                      {tier.perk}
                    </span>
                  </div>

                  <h4
                    className={`font-display text-lg font-bold ${
                      isSovereign ? 'text-amber-200' : 'text-[#0F172A]'
                    }`}
                  >
                    {tier.tier}
                  </h4>

                  <p
                    className={`text-xs leading-relaxed ${
                      isSovereign ? 'text-slate-200' : 'text-[#475569]'
                    }`}
                  >
                    {tier.authority}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MODULE 10 — DUAL-LAYER ACADEMY ELO (TRACK #20) */}
      <section
        id="academy-ranks"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <SectionHeading
          id="academy-ranks"
          title="Module 10 · Dual-Layer Academy ELO (Track #20 · 3 Divisions + 7 Member Ranks)"
          lead="Non-monotonic institutional and member taxonomy governed by Dual-Handle Isolation (@username-academyname vs personal @username), combining 3 Group Academy Divisions and 7 Member Academy Tiers."
        />

        {/* Sub-Section 10A: Formula & Dual-Handle Isolation Mechanics */}
        <div className="flex flex-col gap-4 rounded-xl border border-slate-800 bg-[#0B1120] p-5 text-white shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-violet-300">
              SUB-SECTION 10A · FORMULA &amp; ACTIVE MEMBERSHIP ISOLATION
            </span>
            <button
              type="button"
              onClick={() =>
                copyFormula(
                  'track20',
                  'Group Academy ELO = Avg(Top 50% Roster All-Rounder ELO) + Group Clash ELO + Sum(k=1 to 3)[Top 3 Members All-Rounder ELO] | Member Academy (non-monotonic) feeds 0.075x Track #16 ONLY while active & 0.10x Track #18',
                )
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                copiedId === 'track20'
                  ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-300'
                  : 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300 hover:border-cyan-300 hover:text-white'
              }`}
            >
              {copiedId === 'track20' ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copiedId === 'track20' ? 'Copied Formula' : 'Copy Formula'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <div className="rounded-lg border border-violet-400/35 bg-[#111827] px-4 py-3 font-mono text-xs sm:text-sm font-bold text-violet-300">
              Layer 1 (Group): Group Academy ELO = Avg(Top 50% Roster All-Rounder ELO) + Group Clash
              ELO + Σ(k=1 to 3)[Top 3 Members&apos; All-Rounder ELO]
            </div>
            <div className="rounded-lg border border-cyan-400/35 bg-[#111827] px-4 py-3 font-mono text-xs sm:text-sm font-bold text-cyan-300">
              Layer 2 (Member, Non-Monotonic): Feeds 0.075× to Track #16 ONLY while membership is
              active (freezes on leaving/removal) &amp; 0.10× to Track #18
            </div>
          </div>

          <p className="text-sm leading-relaxed text-slate-300">
            Strict <strong className="text-white">Dual-Handle Isolation</strong> binds Academy
            clashes exclusively to institutional handle{' '}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-violet-300">
              @username-academyname
            </code>
            , leaving personal standing{' '}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-cyan-300">
              @username
            </code>{' '}
            shielded while contributing the <span className="font-mono text-emerald-300">0.075×</span>{' '}
            Track #16 bonus only while academy membership remains active.
          </p>
        </div>

        {/* Sub-Section 10B: Detailed 3 Institutional Divisions + 7 Member Academy Ranks */}
        <div className="flex flex-col gap-6">
          {/* Layer 1 Group Divisions (3-Column Grid) */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-violet-700">
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>SUB-SECTION 10B-1 · LAYER 1 GROUP ACADEMY DIVISIONS (3 TIERS)</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {ACADEMY_DIVISIONS.map((div, idx) => {
                const isCitadel = idx === 2;
                return (
                  <div
                    key={div.num}
                    className={`flex flex-col justify-between gap-3 rounded-xl border p-5 ${
                      isCitadel
                        ? 'border-amber-400 bg-gradient-to-br from-[#0B1120] via-[#111C35] to-[#1E1B4B] text-white shadow-md'
                        : 'border-violet-200 bg-violet-50/55'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-bold uppercase ${
                          isCitadel ? 'text-amber-300' : 'text-violet-700'
                        }`}
                      >
                        {div.num}
                      </span>
                      <span
                        className={`rounded-md border px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums ${
                          isCitadel
                            ? 'border-amber-400/60 bg-amber-500/20 text-amber-200'
                            : 'border-violet-300 bg-white text-violet-700'
                        }`}
                      >
                        {div.rangeLabel}
                      </span>
                    </div>
                    <h4
                      className={`font-display text-lg font-bold ${
                        isCitadel ? 'text-white' : 'text-[#0F172A]'
                      }`}
                    >
                      {div.num} — {div.name}
                    </h4>
                    <div
                      className={`font-mono text-xs ${
                        isCitadel ? 'text-cyan-300' : 'text-[#475569]'
                      }`}
                    >
                      Division Cap: <strong>{div.capLabel}</strong>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Layer 2 Member Ranks (7-Tier Grid) */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>SUB-SECTION 10B-2 · LAYER 2 MEMBER ACADEMY RANKS (7 TIERS)</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {ACADEMY_MEMBER_RANK_TIERS.map((tier, idx) => {
                const isPrime = tier.title === 'Sovereign Prime';
                return (
                  <div
                    key={tier.title}
                    className={`flex flex-col justify-between gap-2.5 rounded-xl border p-4 transition-colors ${
                      isPrime
                        ? 'md:col-span-2 lg:col-span-2 border-amber-400 bg-gradient-to-r from-[#0B1120] via-[#111C35] to-[#1E1B4B] text-white shadow-md'
                        : 'border-slate-200 bg-slate-50/75 hover:border-violet-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-xs font-bold tabular-nums ${
                          isPrime
                            ? 'border-amber-400/60 bg-amber-500/20 text-amber-300'
                            : 'border-violet-300 bg-violet-50 text-violet-700'
                        }`}
                      >
                        {isPrime && <Award className="h-3 w-3" aria-hidden="true" />}
                        {tier.band} ELO
                      </span>
                      <span
                        className={`font-mono text-[11px] font-semibold ${
                          isPrime ? 'text-cyan-300' : 'text-slate-500'
                        }`}
                      >
                        Rank {idx + 1} / 7
                      </span>
                    </div>
                    <h4
                      className={`font-display text-base font-bold ${
                        isPrime ? 'text-amber-200' : 'text-[#0F172A]'
                      }`}
                    >
                      {tier.title}
                    </h4>
                    <p
                      className={`text-xs leading-relaxed ${
                        isPrime ? 'text-slate-200' : 'text-[#475569]'
                      }`}
                    >
                      {tier.significance}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
