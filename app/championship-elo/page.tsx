import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ROUTES, SITE_META } from '@/data/telemetry-registry';
import { ChampionshipCalibrationChart } from '@/components/simulators/ChampionshipCalibrationChart';
import { ChampionshipFormatExplorer } from '@/components/simulators/ChampionshipFormatExplorer';
import { ArenaDomainDeepDive } from '@/components/simulators/ArenaDomainDeepDive';
import { SettlementTimelineExplorer } from '@/components/simulators/SettlementTimelineExplorer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { buildCoreSchemaNodes, buildPageMetadata } from '@/data/seo-metadata';
import {
  CardSparkVisual,
  SubpageHeroShowcase,
  TelemetrySectionBanner,
} from '@/components/ui/TelemetryVisuals';

export const metadata: Metadata = buildPageMetadata({
  title: '04. Championship ELO & 500-Baseline Calibration (Track #17)',
  description: ROUTES[3].description,
  path: 'championship-elo/',
  image: 'championship-strategy.jpg',
  imageAlt: 'Arithmo-Edge Track #17 Championship ELO & 500-Baseline Calibration',
  keywords: [
    'Track #17 Championship ELO',
    '500-Baseline Calibration',
    'Seed 0 Provisional Window',
    'BdMO Special Warm-Up Championship',
    'The Infinite Gauntlet',
  ],
});

export default function ChampionshipEloPage() {
  const core = buildCoreSchemaNodes({
    pageTitle: '04. Championship ELO & 500-Baseline Calibration (Track #17)',
    description: ROUTES[3].description,
    path: 'championship-elo/',
    image: 'championship-strategy.jpg',
    imageCaption: 'Track #17 Championship ELO 500-Baseline calibration trajectory',
    mainEntityId: `${SITE_META.canonicalBase}championship-elo/#webapp`,
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      ...core.nodes,
      {
        '@type': 'WebApplication',
        '@id': `${core.pageUrl}#webapp`,
        name: 'Track #17 Championship 500-Baseline Calibration & Format Explorer',
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Any',
        url: core.pageUrl,
        description: ROUTES[3].description,
        creator: { '@id': core.orgId },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'Event',
        '@id': `${core.pageUrl}#bdmo-warmup`,
        name: 'BdMO Special Warm-Up Championship (Mixed Mathematical Olympiad #05)',
        startDate: '2026-12-21',
        endDate: '2026-12-22',
        eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
        eventStatus: 'https://schema.org/EventScheduled',
        location: {
          '@type': 'VirtualLocation',
          url: SITE_META.sisterPortals[0].url,
        },
        organizer: { '@id': core.orgId },
        description:
          'December 21–22, 2026 BdMO Special Warm-Up Championship operating under Mixed Mathematical Olympiad (#05) and Track #17 Championship ELO telemetry.',
      },
      {
        '@type': 'FAQPage',
        '@id': `${core.pageUrl}#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Which championship formats operate in December 2026 under the staged rollout?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Throughout all of December 2026—including the Dec 21–22 BdMO Special Warm-Up Championship—only Mixed Mathematical Olympiad (#05) and custom seasonal contests operate, backed by Portal #10 Arithmo Forge 5-pillar problem authoring launching Dec 20, 2026. Single-domain arenas #01–#04 unlock sequentially Mid-January – March 2027.',
            },
          },
          {
            '@type': 'Question',
            name: 'How does the Track #17 500-baseline provisional calibration work?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Championship ELO initializes visibly at Seed 0, while the backend applies a Codeforces-style 500-baseline provisional calibration for the first 6 contests, reverting to standard rating deltas once the solver crosses 500+ or completes 6 contests. Exactly 0.075 × Championship ELO feeds into Track #16.',
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 sm:px-6 py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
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
              04. Championship ELO &amp; 500-Baseline Calibration (Track #17)
            </h1>
            <p className="max-w-[70ch] text-sm sm:text-base leading-relaxed text-slate-300">
              Non-monotonic tournament telemetry for Saturday Special Windows, Seasonal
              Championships, and Periodic Sunday Mega Arena Contests starting at Seed 0.
            </p>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 pt-1">
              <a
                href="#calibration-curve"
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center rounded-lg bg-[#06B6D4] px-4 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-cyan-300 whitespace-nowrap"
              >
                Inspect 500-Baseline Curve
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
              badge="500-BASELINE CALIBRATION ENGINE"
              metricLabel="FIRST 6 CONTESTS · SEED 0"
              title="Championship Calibration Window"
              metricValue="0 → 564"
              caption="Actual Seed 0 · Backend 500-baseline calibration (first 6 contests)"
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
              Sat Special Windows &amp; Periodic Sunday Mega Arena Contests
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Governs Saturday Special Windows &amp; Seasonal Championships (including the{' '}
              <strong className="text-white">Dec 21–22, 2026 BdMO Special Warm-Up Championship</strong>)
              and Periodic Sunday Mega Arena Contests (<strong className="text-white">The Infinite Gauntlet</strong>).
              Throughout December 2026, only{' '}
              <strong className="text-cyan-300">Mixed Olympiad (#05)</strong> and custom seasonal
              contests operate, powered ahead of major contests by{' '}
              <strong className="text-emerald-300">Arithmo Forge (Portal #10, Dec 20 launch)</strong>.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 rounded-xl border border-white/12 bg-white/[0.05] p-5 transition-colors hover:border-amber-400/50">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-amber-400">
                ALL-ROUNDER CROSS-FEED
              </div>
              <CardSparkVisual variant="spark" accent="amber" />
            </div>
            <div className="font-mono text-3xl font-bold text-amber-300 tabular-nums">
              0.075× Weight
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Exactly <span className="font-mono text-amber-300">0.075 × Championship ELO</span>{' '}
              feeds directly into{' '}
              <Link href="/all-rounder" className="text-cyan-300 underline hover:text-cyan-200">
                Track #16 (Overall All-Rounder ELO)
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* 2. THE 500-BASELINE BACKEND CALIBRATION CURVE */}
      <section
        id="calibration-curve"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="championship"
          eyebrow="SECTION 02 · TRACK #17 CALIBRATION ENGINE"
          caption="Seed 0 Public Start & Backend 500-Baseline Calibration (First 6 Contests)"
        />
        <SectionHeading
          id="calibration-curve"
          title="The 500-Baseline Backend Calibration Curve"
          lead="Track #17 initializes visibly at Seed 0 while applying a Codeforces-style 500-baseline provisional calibration for the first 6 contests."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50/75 p-5 transition-colors hover:border-sky-300">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
                ACTUAL STARTING SEED
              </div>
              <CardSparkVisual variant="spark" accent="cyan" />
            </div>
            <div className="font-mono text-3xl font-bold text-[#0284C7]">Starts at 0</div>
            <p className="text-sm leading-relaxed text-[#475569]">
              Actual Championship ELO starting seed is{' '}
              <span className="font-mono font-semibold text-[#0284C7]">0</span> prior to entering
              their opening championship round.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50/75 p-5 transition-colors hover:border-indigo-300">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#4F46E5]">
                BACKEND PROVISIONAL ENGINE
              </div>
              <CardSparkVisual variant="orbit" accent="indigo" />
            </div>
            <div className="font-mono text-3xl font-bold text-[#4F46E5]">500-Baseline (6 Events)</div>
            <p className="text-sm leading-relaxed text-[#475569]">
              Backend applies a Codeforces-style{' '}
              <span className="font-mono font-semibold text-[#4F46E5]">
                500-baseline provisional calibration for the first 6 contests
              </span>
              , reverting to standard rating deltas once the user crosses 500+ or completes 6
              contests.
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
          caption="Dec 21–22 BdMO Special Warm-Up Championship (Mixed #05), Infinite Gauntlet & 0.075× Feed"
        />
        <SectionHeading
          id="championship-formats"
          title="National Championship & Sunday Mega Format Simulator"
          lead="Compare Saturday Special Windows & Seasonal Championships (including the Dec 21–22 BdMO Special Warm-Up Championship) against Periodic Sunday Mega Arena Contests and Dec 20 Portal #10 Arithmo Forge authoring audits."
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
