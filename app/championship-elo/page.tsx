import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ROUTES, SITE_META } from '@/data/telemetry-registry';
import { ChampionshipCalibrationChart } from '@/components/simulators/ChampionshipCalibrationChart';
import { ChampionshipFormatExplorer } from '@/components/simulators/ChampionshipFormatExplorer';
import { ArenaDomainDeepDive } from '@/components/simulators/ArenaDomainDeepDive';
import { SettlementTimelineExplorer } from '@/components/simulators/SettlementTimelineExplorer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  CardSparkVisual,
  SubpageHeroShowcase,
  TelemetrySectionBanner,
} from '@/components/ui/TelemetryVisuals';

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
      {/* 1. HERO & TELEMETRY OVERVIEW (30% Midnight Navy Anchor) */}
      <section
        id="champ-hero"
        className="scroll-mt-24 flex flex-col gap-7 rounded-2xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8 text-white shadow-lg"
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
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center rounded-lg bg-[#06B6D4] px-4 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-cyan-300 whitespace-nowrap"
              >
                Inspect 500-Seed Calibration Curve
              </a>
              <Link
                href="/all-rounder"
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center rounded-lg border border-indigo-400/50 bg-[#4F46E5]/25 px-4 text-sm font-semibold text-white transition-colors hover:border-indigo-300 hover:bg-[#4F46E5]/40 whitespace-nowrap"
              >
                ← 03. All-Rounder &amp; World Cup
              </Link>
              <Link
                href="/"
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-medium text-slate-100 transition-colors hover:border-cyan-400/60 hover:text-white whitespace-nowrap"
              >
                01. Home
              </Link>
            </div>
          </div>

          <div className="flex items-center">
            <SubpageHeroShowcase
              imageKey="championship"
              badge="500-SEED CALIBRATION ENGINE"
              metricLabel="CONTESTS #1 TO #6"
              title="Championship Tournament Window"
              metricValue="0 → 564"
              caption="Frontend starts at 0 · Invisible 500 System Expectation Seed"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2.5 rounded-xl border border-white/12 bg-white/[0.05] p-5 transition-colors hover:border-amber-400/50">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-amber-400">
                COVERED FLAGSHIP EVENTS
              </div>
              <CardSparkVisual variant="layers" accent="amber" />
            </div>
            <h3 className="font-display text-lg font-bold text-white">
              National Championships &amp; Sunday Mega Contests
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Governs Saturday National &amp; Seasonal Championships (such as the{' '}
              <strong className="text-white">21–22 December BdMO Warm-Up Championship</strong>) and
              periodic Sunday Mega Contests (such as{' '}
              <strong className="text-white">The Infinite Gauntlet</strong>).
            </p>
          </div>
          <div className="flex flex-col gap-2.5 rounded-xl border border-white/12 bg-white/[0.05] p-5 transition-colors hover:border-amber-400/50">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-amber-400">
                ALL-ROUNDER CROSS-FEED
              </div>
              <CardSparkVisual variant="spark" accent="amber" />
            </div>
            <div
              data-gsap="counter"
              data-target="35"
              data-suffix="% Weight"
              data-final="35% Weight"
              className="font-mono text-3xl font-bold text-amber-300 tabular-nums"
            >
              35% Weight
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Exactly <span className="font-mono text-amber-300">35% (0.35 × Championship ELO)</span>{' '}
              feeds directly into{' '}
              <Link href="/all-rounder" className="text-cyan-300 underline hover:text-cyan-200">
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
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="championship"
          eyebrow="SECTION 02 · TRACK #17 CALIBRATION ENGINE"
          caption="500-Seed Invisible Backend Anchor & Multi-Profile Calibration Curve"
        />
        <SectionHeading
          id="calibration-curve"
          title="The 500-Seed Backend Calibration Curve"
          lead="Track #17 separates public display initialization from backend mathematical expectation across a solver's opening 6 flagship championships."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50/75 p-5 transition-colors hover:border-sky-300">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
                FRONTEND DISPLAY
              </div>
              <CardSparkVisual variant="spark" accent="cyan" />
            </div>
            <div className="font-mono text-3xl font-bold text-[#0284C7]">Starts at 0</div>
            <p className="text-sm leading-relaxed text-[#475569]">
              Starts visibly at <span className="font-mono font-semibold text-[#0284C7]">0</span> on
              a solver&apos;s public profile before their first championship round.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50/75 p-5 transition-colors hover:border-indigo-300">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#4F46E5]">
                BACKEND CALIBRATION ENGINE
              </div>
              <CardSparkVisual variant="orbit" accent="indigo" />
            </div>
            <div className="font-mono text-3xl font-bold text-[#4F46E5]">500 Invisible Seed</div>
            <p className="text-sm leading-relaxed text-[#475569]">
              Calibrates the solver across their first{' '}
              <span className="font-mono font-semibold text-[#4F46E5]">6 championships</span> against
              an invisible{' '}
              <span className="font-mono font-semibold text-[#4F46E5]">
                500 System Expectation Seed
              </span>{' '}
              to prevent artificial rating spikes while converging rapidly to true championship
              strength.
            </p>
          </div>
        </div>

        <ChampionshipCalibrationChart />
      </section>

      {/* 3. CHAMPIONSHIP & SUNDAY MEGA FORMAT SIMULATOR */}
      <section
        id="championship-formats"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="hero"
          eyebrow="SECTION 03 · NATIONAL & SUNDAY MEGA SIMULATOR"
          caption="BdMO Warm-Up Championship, The Infinite Gauntlet & 0.35× Track #16 Cross-Feed"
        />
        <SectionHeading
          id="championship-formats"
          title="National Championship & Sunday Mega Format Simulator"
          lead="Compare Saturday National Championships against Sunday Mega Contests (The Infinite Gauntlet) and preview live Track #16 cross-feeds alongside Sunday Mega Total + 1 audit readiness."
        />
        <ChampionshipFormatExplorer />
      </section>

      {/* 4. ARENA DOMAIN DEEP-DIVE & SAMPLE PROBLEM TELEMETRY */}
      <section
        id="championship-domain-prep"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="core-arenas"
          eyebrow="SECTION 04 · 5-ARENA SYLLABUS & MIXED SIMULATION"
          caption="Arena Domain Deep-Dive, Sample Olympiad Problems & 5-Match Streak Curves"
        />
        <SectionHeading
          id="championship-domain-prep"
          title="Arena Domain Deep-Dive & Sample Problem Telemetry Cards"
          lead="Inspect each Olympiad discipline (#01–#05 Mixed) that converges into Championship rounds, including segment cap brackets and simulated 5-match streaks."
        />
        <ArenaDomainDeepDive />
      </section>

      {/* 5. SETTLEMENT & CALIBRATION TIMELINE */}
      <section
        id="championship-timeline"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="expectation"
          eyebrow="SECTION 05 · CHAMPIONSHIP CADENCE & ARBITRATION"
          caption="Pre-Round 0→500 Seed Engine, Hacking Phases & Final Settlement"
        />
        <SectionHeading
          id="championship-timeline"
          title="Championship Cadence & Settlement Timeline Explorer"
          lead="Walk through Saturday Championship calibration stages and Sunday Mega audit clocks alongside Weekly General and Expert cycles."
        />
        <SettlementTimelineExplorer />
      </section>
    </div>
  );
}
