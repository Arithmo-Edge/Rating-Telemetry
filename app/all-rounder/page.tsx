import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ROUTES, SITE_META } from '@/data/telemetry-registry';
import { DynamicSubpageMatrixField } from '@/components/three/ThreeViewportWrapper';
import { AllRounderCalculator } from '@/components/simulators/AllRounderCalculator';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: '03. Overall All-Rounder ELO & World Cup (Track #16)',
  description: ROUTES[2].description,
  alternates: {
    canonical: `${SITE_META.canonicalBase}all-rounder/`,
  },
};

export default function AllRounderPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 sm:px-6 py-8 sm:py-12">
      {/* 1. HERO & TELEMETRY OVERVIEW */}
      <section
        id="all-rounder-hero"
        className="flex flex-col gap-7 rounded-2xl border border-cyan-500/20 bg-[#111827]/75 p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] items-stretch gap-8">
          <div className="flex flex-col justify-center gap-4">
            <div className="font-mono text-xs tracking-wider text-cyan-400">
              ROUTE 03 · TRACK #16 · GLOBAL UNIFIED SOLVER INDEX
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-white [text-wrap:balance]">
              03. Overall All-Rounder ELO &amp; World Cup (Track #16)
            </h1>
            <p className="max-w-[70ch] text-sm sm:text-base leading-relaxed text-slate-300">
              Global unified solver index aggregating all 5 Domain Arenas, Championship performance,
              and Academy merit.
            </p>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 pt-1">
              <a
                href="#all-rounder-calculator"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-cyan-500 px-4 text-sm font-semibold text-[#090D16] transition-colors hover:bg-cyan-400 whitespace-nowrap"
              >
                Open All-Rounder Calculator
              </a>
              <Link
                href="/"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-white/15 bg-[#090D16]/80 px-4 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-500/50 hover:text-white whitespace-nowrap"
              >
                ← 01. Home
              </Link>
              <Link
                href="/championship-elo"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-violet-500/40 bg-violet-500/15 px-4 text-sm font-semibold text-slate-100 transition-colors hover:border-violet-400 hover:bg-violet-500/25 whitespace-nowrap"
              >
                04. Championship &amp; 500-Seed →
              </Link>
            </div>
          </div>

          <div className="flex items-center">
            <DynamicSubpageMatrixField
              accent="emerald"
              caption="Track #16 Unified Index · Seed 500 · Top 128 World Cup"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-cyan-400">
              INITIALIZATION VALUE
            </div>
            <div className="font-mono text-3xl font-bold text-cyan-400 tabular-nums">500</div>
            <p className="text-sm leading-relaxed text-slate-300">
              Computed at initialization as{' '}
              <span className="font-mono text-cyan-400">5 × 100 + 0 + 0 = 500</span> across the 5
              starting Arena ELOs, initial Championship ELO (0), and Member Academy ELO (0).
            </p>
          </div>
          <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-violet-400">
              CROSS-TRACK WEIGHTS
            </div>
            <div className="font-mono text-3xl font-bold text-violet-400 tabular-nums">
              0.35 · 0.50
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Combines 100% of all 5 Domain Arena ELOs with{' '}
              <span className="font-mono text-amber-400">0.35 × Championship ELO</span> (Track #17)
              and <span className="font-mono text-emerald-400">0.50 × Member Academy ELO</span>{' '}
              (Track #20).
            </p>
          </div>
        </div>
      </section>

      {/* 2. CANONICAL MASTER FORMULA & INTERACTIVE CALCULATOR */}
      <section
        id="all-rounder-calculator"
        className="flex flex-col gap-6 rounded-2xl border border-violet-500/20 bg-[#111827]/75 p-6 sm:p-8"
      >
        <SectionHeading
          id="all-rounder-calculator"
          title="Canonical Master Formula & All-Rounder Telemetry Calculator"
          lead="Adjust the 5 Domain Arena ELOs, Championship ELO, Member Academy ELO, and consecutive clean match streak to evaluate live Overall All-Rounder ELO and Forge/World Cup status."
        />
        <AllRounderCalculator />
      </section>

      {/* 3. SYSTEM MILESTONES & ANNUAL WORLD CUP QUALIFICATION */}
      <section
        id="world-cup-milestones"
        className="flex flex-col gap-6 rounded-2xl border border-emerald-500/20 bg-[#111827]/75 p-6 sm:p-8"
      >
        <SectionHeading
          id="world-cup-milestones"
          title="System Milestones & Annual World Cup Qualification"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-emerald-400">
              PORTAL #10 (ARITHMO FORGE) AUTHORING GATE
            </div>
            <div className="font-mono text-2xl font-bold text-emerald-400">
              1500+ ELO · 6 Clean
            </div>
            <h3 className="font-display text-lg font-semibold text-white">
              Original Problem Authoring Unlock
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Reaching 1500+ Overall All-Rounder ELO combined with 6 consecutive clean matches
              unlocks the ability to submit original problems to Arithmo Forge (Portal #10).
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-cyan-400">
              ANNUAL WORLD CUP QUALIFICATION
            </div>
            <div className="font-mono text-2xl font-bold text-cyan-400">Top 128 Solvers</div>
            <h3 className="font-display text-lg font-semibold text-white">
              Direct Leaderboard Qualification &amp; Track #16 Feed
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              At the end of the competitive year, the Top 128 solvers on the Overall All-Rounder ELO
              leaderboard qualify directly for the Annual World Cup. Every round played in the
              Annual World Cup feeds ELO directly into Track #16 (Overall All-Rounder ELO).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
