import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ROUTES, SITE_META } from '@/data/telemetry-registry';
import { DynamicSubpageMatrixField } from '@/components/three/ThreeViewportWrapper';
import { ChampionshipCalibrationChart } from '@/components/simulators/ChampionshipCalibrationChart';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: '04. Championship ELO & 500-Seed Calibration (Track #17)',
  description: ROUTES[3].description,
  alternates: {
    canonical: `${SITE_META.canonicalBase}championship-elo/`,
  },
};

export default function ChampionshipEloPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 sm:px-6 py-8 sm:py-12">
      {/* 1. HERO & TELEMETRY OVERVIEW */}
      <section
        id="champ-hero"
        className="flex flex-col gap-7 rounded-2xl border border-amber-500/20 bg-[#111827]/75 p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] items-stretch gap-8">
          <div className="flex flex-col justify-center gap-4">
            <div className="font-mono text-xs tracking-wider text-amber-400">
              ROUTE 04 · TRACK #17 · FLAGSHIP TOURNAMENT TELEMETRY
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-white [text-wrap:balance]">
              04. Championship ELO &amp; 500-Seed Calibration (Track #17)
            </h1>
            <p className="max-w-[70ch] text-sm sm:text-base leading-relaxed text-slate-300">
              High-stakes flagship tournament telemetry for Saturday National/Seasonal Championships
              and periodic Sunday Mega Contests.
            </p>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 pt-1">
              <a
                href="#calibration-curve"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-cyan-500 px-4 text-sm font-semibold text-[#090D16] transition-colors hover:bg-cyan-400 whitespace-nowrap"
              >
                Inspect 500-Seed Calibration Curve
              </a>
              <Link
                href="/all-rounder"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-violet-500/40 bg-violet-500/15 px-4 text-sm font-semibold text-slate-100 transition-colors hover:border-violet-400 hover:bg-violet-500/25 whitespace-nowrap"
              >
                ← 03. All-Rounder &amp; World Cup
              </Link>
              <Link
                href="/"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-white/15 bg-[#090D16]/80 px-4 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-500/50 hover:text-white whitespace-nowrap"
              >
                01. Home
              </Link>
            </div>
          </div>

          <div className="flex items-center">
            <DynamicSubpageMatrixField
              accent="amber"
              caption="500-Seed Calibration Window · Contests #1–#6"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-amber-400">
              COVERED FLAGSHIP EVENTS
            </div>
            <h3 className="font-display text-lg font-semibold text-white">
              National Championships &amp; Sunday Mega Contests
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Governs Saturday National &amp; Seasonal Championships (such as the{' '}
              <strong className="text-white">21–22 December BdMO Warm-Up Championship</strong>) and
              periodic Sunday Mega Contests (such as{' '}
              <strong className="text-white">The Infinite Gauntlet</strong>).
            </p>
          </div>
          <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-amber-400">
              ALL-ROUNDER CROSS-FEED
            </div>
            <div className="font-mono text-3xl font-bold text-amber-400">35% Weight</div>
            <p className="text-sm leading-relaxed text-slate-300">
              Exactly <span className="font-mono text-amber-400">35% (0.35 × Championship ELO)</span>{' '}
              feeds directly into{' '}
              <Link href="/all-rounder" className="text-cyan-400 underline hover:text-cyan-300">
                Track #16 (Overall All-Rounder ELO)
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* 2. THE 500-SEED BACKEND CALIBRATION CURVE */}
      <section
        id="calibration-curve"
        className="flex flex-col gap-6 rounded-2xl border border-cyan-500/20 bg-[#111827]/75 p-6 sm:p-8"
      >
        <SectionHeading
          id="calibration-curve"
          title="The 500-Seed Backend Calibration Curve"
          lead="Track #17 separates public display initialization from backend mathematical expectation across a solver's opening 6 flagship championships."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-cyan-400">FRONTEND DISPLAY</div>
            <div className="font-mono text-3xl font-bold text-cyan-400">Starts at 0</div>
            <p className="text-sm leading-relaxed text-slate-300">
              Starts visibly at <span className="font-mono text-cyan-400">0</span> on a
              solver&apos;s public profile before their first championship round.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-violet-400">
              BACKEND CALIBRATION ENGINE
            </div>
            <div className="font-mono text-3xl font-bold text-violet-400">500 Invisible Seed</div>
            <p className="text-sm leading-relaxed text-slate-300">
              Calibrates the solver across their first{' '}
              <span className="font-mono text-violet-400">6 championships</span> against an
              invisible{' '}
              <span className="font-mono text-violet-400">500 System Expectation Seed</span> to
              prevent artificial rating spikes while converging rapidly to true championship
              strength.
            </p>
          </div>
        </div>

        <ChampionshipCalibrationChart />
      </section>
    </div>
  );
}
