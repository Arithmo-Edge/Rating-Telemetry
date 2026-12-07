import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ROUTES, SITE_META } from '@/data/telemetry-registry';
import { AllRounderCalculator } from '@/components/simulators/AllRounderCalculator';
import { TelemetryFlowMap } from '@/components/simulators/TelemetryFlowMap';
import { WorldCupSeasonPlanner } from '@/components/simulators/WorldCupSeasonPlanner';
import { GovernanceAndFaqSection } from '@/components/simulators/GovernanceAndFaqSection';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { buildCoreSchemaNodes, buildPageMetadata } from '@/data/seo-metadata';
import {
  CardSparkVisual,
  SubpageHeroShowcase,
  TelemetrySectionBanner,
} from '@/components/ui/TelemetryVisuals';

export const metadata: Metadata = buildPageMetadata({
  title: '03. Overall All-Rounder ELO & World Cup (Track #16)',
  description: ROUTES[2].description,
  path: 'all-rounder/',
  image: 'expectation-wave.jpg',
  imageAlt: 'Arithmo-Edge Track #16 Overall All-Rounder RMS Composite & Annual World Cup',
  keywords: [
    'Track #16',
    'Overall All-Rounder ELO',
    'RMS Composite Formula',
    'Seed 240.00',
    'Annual World Cup Top 128',
    'Portal #10 Arithmo Forge 1500+ Gate',
  ],
});

export default function AllRounderPage() {
  const core = buildCoreSchemaNodes({
    pageTitle: '03. Overall All-Rounder ELO & World Cup (Track #16)',
    description:
      'Track #16 Overall All-Rounder ELO (non-monotonic) starts at 240.00 via RMS(Arena_ELO_i - 60) across all 5 Weighted (70/30) Arena ELOs plus 0.075 × (Championship ELO + Active Member Academy ELO). Governs Portal #10 Arithmo Forge (launching Dec 20, 2026) and Top 128 Annual World Cup qualification.',
    path: 'all-rounder/',
    image: 'expectation-wave.jpg',
    imageCaption: 'Track #16 Overall All-Rounder RMS aggregation curve and World Cup qualification',
    mainEntityId: `${SITE_META.canonicalBase}all-rounder/#webapp`,
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      ...core.nodes,
      {
        '@type': 'WebApplication',
        '@id': `${core.pageUrl}#webapp`,
        name: 'Track #16 Overall All-Rounder RMS Calculator & World Cup Planner',
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Any',
        url: core.pageUrl,
        description: ROUTES[2].description,
        creator: { '@id': core.orgId },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'TechArticle',
        '@id': `${core.pageUrl}#article`,
        headline: 'Track #16 Overall All-Rounder RMS Composite & Top 128 Annual World Cup',
        description: ROUTES[2].description,
        author: { '@id': core.orgId },
        publisher: { '@id': core.orgId },
        image: { '@id': core.imageId },
        mainEntityOfPage: { '@id': core.pageId },
      },
      {
        '@type': 'FAQPage',
        '@id': `${core.pageUrl}#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How is Track #16 Overall All-Rounder ELO computed?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Track #16 equals round(240 + sqrt(sum(max(0, Arena_ELO_i - 60)^2 for i in 1..5) / 5) + 0.075 * (Championship_ELO + Active_Member_Academy_ELO), 2), initializing at 240.00 when all 5 Weighted (70/30) Domain Arenas sit at Seed 60.',
            },
          },
          {
            '@type': 'Question',
            name: 'What unlocks Portal #10 Arithmo Forge and the Annual World Cup?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Reaching 1500+ Overall All-Rounder ELO with 6 consecutive clean matches unlocks 5-pillar original problem authoring on Arithmo Forge (Portal #10, launching Dec 20, 2026). The year-end Top 128 solvers on Track #16 qualify directly for the Annual World Cup.',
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
        id="all-rounder-hero"
        className="scroll-mt-24 flex flex-col gap-7 rounded-2xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8 text-white shadow-lg"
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
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center rounded-lg bg-[#06B6D4] px-4 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-cyan-300 whitespace-nowrap"
              >
                Open All-Rounder Calculator
              </a>
              <Link
                href="/"
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-medium text-slate-100 transition-colors hover:border-cyan-400/60 hover:text-white whitespace-nowrap"
              >
                ← 01. Home
              </Link>
              <Link
                href="/championship-elo"
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center rounded-lg border border-indigo-400/50 bg-[#4F46E5]/25 px-4 text-sm font-semibold text-white transition-colors hover:border-indigo-300 hover:bg-[#4F46E5]/40 whitespace-nowrap"
              >
                04. Championship &amp; 500-Baseline →
              </Link>
            </div>
          </div>

          <div className="flex items-center">
            <SubpageHeroShowcase
              imageKey="hero"
              badge="UNIFIED GLOBAL STANDING"
              metricLabel="TRACK #16 INITIAL SEED"
              title="Overall All-Rounder RMS Composite"
              metricValue="240.00"
              caption="Public Standings (#07) V1.0 Dec 16 · Portal #10 Forge Dec 20 (1500+)"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2.5 rounded-xl border border-white/12 bg-white/[0.05] p-5 transition-colors hover:border-cyan-400/50">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-cyan-400">
                INITIALIZATION BASELINE (SEED 240.00)
              </div>
              <CardSparkVisual variant="orbit" accent="cyan" />
            </div>
            <div
              data-gsap="counter"
              data-target="240"
              data-decimals="2"
              data-final="240.00"
              className="font-mono text-3xl font-bold text-cyan-300 tabular-nums"
            >
              240.00
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Computed as{' '}
              <span className="font-mono text-cyan-300">
                round(240 + sqrt(Σ(max(0, Arena_ELOᵢ − 60)²) / 5) + 0.075 × (Champ + Active Acad), 2)
              </span>
              , initializing at <span className="font-mono text-cyan-300">240.00</span> when all 5
              Weighted (70/30) Arenas sit at 60.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 rounded-xl border border-white/12 bg-white/[0.05] p-5 transition-colors hover:border-indigo-400/50">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-indigo-300">
                CROSS-TRACK MULTIPLIERS
              </div>
              <CardSparkVisual variant="spark" accent="indigo" />
            </div>
            <div className="font-mono text-3xl font-bold text-indigo-300 tabular-nums">
              0.075 · 0.075
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Blends Root Mean Square arena mastery above 60 with{' '}
              <span className="font-mono text-amber-300">0.075 × Championship ELO</span> (Track #17)
              and{' '}
              <span className="font-mono text-emerald-300">0.075 × Active Member Academy ELO</span>{' '}
              (Track #20, freezes on exit/removal).
            </p>
          </div>
        </div>
      </section>

      {/* 2. CANONICAL MASTER FORMULA & INTERACTIVE CALCULATOR */}
      <section
        id="all-rounder-calculator"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="expectation"
          eyebrow="SECTION 02 · COMPOSITE TELEMETRY SIMULATOR"
          caption="RMS Overall All-Rounder Formula, Active Academy Toggle & Top 128 Cut-Off"
        />
        <SectionHeading
          id="all-rounder-calculator"
          title="Canonical RMS Formula & All-Rounder Telemetry Calculator"
          lead="Adjust the 5 Domain Arena ELOs, Championship ELO, Active Member Academy ELO, and consecutive clean match streak to evaluate live Track #16 ELO and Forge/World Cup status."
        />
        <AllRounderCalculator />
      </section>

      {/* 3. SYSTEM MILESTONES & ANNUAL WORLD CUP QUALIFICATION */}
      <section
        id="world-cup-milestones"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <SectionHeading
          id="world-cup-milestones"
          title="System Milestones & Annual World Cup Qualification"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/75 p-5 transition-colors hover:border-emerald-300">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#059669]">
                PORTAL #10 (ARITHMO FORGE) · LAUNCHES DEC 20, 2026
              </div>
              <CardSparkVisual variant="shield" accent="emerald" />
            </div>
            <div className="font-mono text-2xl font-bold text-[#059669]">
              1500+ ELO · 6 Clean
            </div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              5-Pillar Problem Authoring Unlock (Dec 20, 2026)
            </h3>
            <p className="text-sm leading-relaxed text-[#475569]">
              Launching <strong className="text-[#0F172A]">Dec 20, 2026</strong> alongside Mixed
              Expert Mode (TRK-10) ahead of major contests: reaching 1500+ Overall All-Rounder ELO
              combined with 6 consecutive clean matches unlocks 5-pillar original problem authoring
              on Arithmo Forge (Portal #10).
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/75 p-5 transition-colors hover:border-sky-300">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
                ANNUAL WORLD CUP QUALIFICATION
              </div>
              <CardSparkVisual variant="orbit" accent="cyan" />
            </div>
            <div className="font-mono text-2xl font-bold text-[#0284C7]">Top 128 Solvers</div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              Direct Leaderboard Qualification &amp; Track #16 Feed
            </h3>
            <p className="text-sm leading-relaxed text-[#475569]">
              At the end of the competitive year, the Top 128 solvers on the Overall All-Rounder ELO
              leaderboard qualify directly for the Annual World Cup. Every round played in the
              Annual World Cup feeds ELO directly into Track #16 (Overall All-Rounder ELO).
            </p>
          </div>
        </div>
      </section>

      {/* 4. VISUAL TELEMETRY DATA FLOW & CROSS-FEED ARCHITECTURE MAP */}
      <section
        id="all-rounder-flow-map"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="academy"
          eyebrow="SECTION 04 · TRACK #16 CROSS-FEED ARCHITECTURE"
          caption="Interactive Node Graph: RMS(Arenas − 60) + 0.075× Champ + 0.075× Active Acad → World Cup"
        />
        <SectionHeading
          id="all-rounder-flow-map"
          title="Visual Telemetry Data Flow & Cross-Feed Architecture Map"
          lead="Click any upstream or downstream node to inspect how Track #16 aggregates RMS arena scores, 0.075× Championship, and 0.075× Active Member Academy streams into World Cup and Portal #10 gates."
        />
        <TelemetryFlowMap />
      </section>

      {/* 5. WORLD CUP QUALIFICATION GAP & PATHWAY PLANNER */}
      <section
        id="world-cup-planner"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="championship"
          eyebrow="SECTION 05 · QUALIFICATION TARGETING"
          caption="World Cup Cut-Off Gap & Cross-Track Improvement Planner"
        />
        <SectionHeading
          id="world-cup-planner"
          title="World Cup Qualification Gap & Track Contribution Planner"
          lead="Select your target milestone—from 1500+ Portal #10 Forge access to Top 128 World Cup qualification—to see how much gain is needed across Core Arenas, Championship, or Member Academy."
        />
        <WorldCupSeasonPlanner />
      </section>

      {/* 6. GOVERNANCE & ANTI-FARM SAFEGUARDS */}
      <section
        id="all-rounder-governance"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="hero"
          eyebrow="SECTION 06 · LEADERBOARD INTEGRITY & FAQ"
          caption="Zero Pay-to-Win Enforcement, Anti-Farm Protection & Technical FAQ"
        />
        <SectionHeading
          id="all-rounder-governance"
          title="Integrity Governance Matrix & Technical FAQ"
          lead="Verify how clean match streaks, Zero Pay-to-Win separation, and Anti-Farm bot locks safeguard the Top 128 World Cup standings."
        />
        <GovernanceAndFaqSection />
      </section>
    </div>
  );
}
