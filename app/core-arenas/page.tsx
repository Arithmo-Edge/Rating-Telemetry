import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  CORE_FIVE_DOMAINS,
  ROUTES,
  SITE_META,
} from '@/data/telemetry-registry';
import { CoreArenasWorkspace } from '@/components/simulators/CoreArenasWorkspace';
import { HeadToHeadEloCalculator } from '@/components/simulators/HeadToHeadEloCalculator';
import { ArenaDomainDeepDive } from '@/components/simulators/ArenaDomainDeepDive';
import { SettlementTimelineExplorer } from '@/components/simulators/SettlementTimelineExplorer';
import { FormulaBox } from '@/components/ui/FormulaBox';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { buildCoreSchemaNodes, buildPageMetadata } from '@/data/seo-metadata';
import {
  CardSparkVisual,
  SubpageHeroShowcase,
  TelemetrySectionBanner,
} from '@/components/ui/TelemetryVisuals';

export const metadata: Metadata = buildPageMetadata({
  title: '02. Core 15 Arena ELOs (5 Arenas × 3 Tiers)',
  description: ROUTES[1].description,
  path: 'core-arenas/',
  image: 'core-arenas.jpg',
  imageAlt: 'Arithmo-Edge Core 15 Arena ELOs — 5 Canonical Olympiad Disciplines × 3 Tiers',
  keywords: [
    'Number Theory ELO',
    'Algebra ELO',
    'Geometry ELO',
    'Combinatorics ELO',
    'Mixed Mathematical Olympiad ELO',
    'Strict No-Mixed Policy',
    'Provisional Boost',
  ],
});

export default function CoreArenasPage() {
  const core = buildCoreSchemaNodes({
    pageTitle: '02. Core 15 Arena ELOs (5 Arenas × 3 Tiers)',
    description:
      'Core 15 non-monotonic Domain Arena ELO architecture governed by Weighted (70/30) Arena ELO = Math.round((0.70 × Expert ELO) + (0.30 × General ELO)) initialized at Seed 60, with a 3–4 contest Provisional Boost and anti-smurfing protections.',
    path: 'core-arenas/',
    image: 'core-arenas.jpg',
    imageCaption: 'Core 15 Arena ELOs across 5 Canonical Olympiad Arenas × 3 Tiers',
    mainEntityId: `${SITE_META.canonicalBase}core-arenas/#webapp`,
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      ...core.nodes,
      {
        '@type': 'WebApplication',
        '@id': `${core.pageUrl}#webapp`,
        name: 'Core 15 Arena ELO & Head-to-Head Calculator',
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Any',
        url: core.pageUrl,
        description: ROUTES[1].description,
        creator: { '@id': core.orgId },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'ItemList',
        '@id': `${core.pageUrl}#arenas`,
        name: '5 Canonical Arithmo-Edge Olympiad Arenas',
        numberOfItems: CORE_FIVE_DOMAINS.length,
        itemListElement: CORE_FIVE_DOMAINS.map((domain, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: `#${domain.num} ${domain.name}`,
          description: `${domain.topics} (${domain.generalTrackNum} General, ${domain.expertTrackNum} Expert, ${domain.arenaTrackNum} Weighted Arena).`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${core.pageUrl}#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is the canonical weighted formula for Tracks #11–#15 Domain Arena ELOs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Domain Arena ELO is Weighted (70/30): Math.round((0.70 × Expert ELO) + (0.30 × General ELO)), prioritizing Olympiad deductive proof mastery (70%) alongside calculation speed (30%) for a baseline seed of 60.',
            },
          },
          {
            '@type': 'Question',
            name: 'When do Mixed (#05), Expert Mode (TRK-10), and Subject Arenas #01–#04 unlock?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'V1.0 (Dec 16–19, 2026) launches Core Portal (#00) and #05 Mixed Mathematical Olympiad in General Mode only (TRK-05, Seed 200). On Dec 20, 2026, Expert Mode (TRK-10, Seed 0) unlocks alongside Arithmo Forge (#10). Throughout December 2026 only Mixed (#05) and custom seasonal contests run; from Mid-January to March 2027, Arenas #01 Number Theory, #02 Algebra, #03 Geometry, and #04 Combinatorics unlock one by one over a 2-month window.',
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
      {/* 1. HERO & TELEMETRY OVERVIEW (30% Deep Midnight Navy Anchor) */}
      <section
        id="core-hero"
        className="scroll-mt-24 flex flex-col gap-7 rounded-2xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8 text-white shadow-lg"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] items-stretch gap-8">
          <div className="flex flex-col justify-center gap-4">
            <div className="font-mono text-xs tracking-wider text-cyan-400">
              ROUTE 02 · TRACKS #01–#15 · STRICT NO-MIXED POLICY
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-white [text-wrap:balance]">
              02. Core 15 Arena ELOs (5 Arenas × 3 Tiers)
            </h1>
            <p className="max-w-[70ch] text-sm sm:text-base leading-relaxed text-slate-300">
              Deterministic domain-isolated rating architecture across Arenas #01–#04 (#01 Number
              Theory, #02 Algebra, #03 Geometry, #04 Combinatorics &amp; Permutation — unlocking
              sequentially Mid-Jan to March 2027) alongside V1.0 flagship{' '}
              <strong className="text-white">#05 Mixed Mathematical Olympiad</strong> (Dec 16–19
              General Mode · Dec 20 Expert TRK-10 unlock). Strict No-Mixed policy prevents
              cross-domain rating inflation.
            </p>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-300">
              <span className="text-cyan-400">General (#01–#05): 200</span>
              <span aria-hidden="true">·</span>
              <span className="text-indigo-300">Expert (#06–#10): 0 (TRK-10 Dec 20)</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-400">Weighted Arena (#11–#15): 60</span>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 pt-1">
              <a
                href="#arena-simulator"
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center rounded-lg bg-[#06B6D4] px-4 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-cyan-300 whitespace-nowrap"
              >
                Open Arena ELO Simulator
              </a>
              <Link
                href="/"
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-medium text-slate-100 transition-colors hover:border-cyan-400/60 hover:text-white whitespace-nowrap"
              >
                ← 01. Home
              </Link>
              <Link
                href="/all-rounder"
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center rounded-lg border border-indigo-400/50 bg-[#4F46E5]/25 px-4 text-sm font-semibold text-white transition-colors hover:border-indigo-300 hover:bg-[#4F46E5]/40 whitespace-nowrap"
              >
                03. All-Rounder &amp; World Cup →
              </Link>
            </div>
          </div>

          <div className="flex items-center">
            <SubpageHeroShowcase
              imageKey="core-arenas"
              badge="STRICT NO-MIXED ISOLATION"
              metricLabel="TRACKS #01 TO #15"
              title="5 Canonical Arenas × 3 Tiers"
              metricValue="200 / 0 / 60"
              caption="General (#01–#05) · Expert (#06–#10) · Weighted (70/30) Arena ELO (#11–#15)"
            />
          </div>
        </div>

        {/* 5 Canonical Arenas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CORE_FIVE_DOMAINS.map((d, idx) => {
            const isFifth = idx === CORE_FIVE_DOMAINS.length - 1;
            return (
              <div
                key={d.key}
                className={`flex flex-col gap-3 rounded-xl border p-5 transition-colors ${
                  isFifth
                    ? 'md:col-span-2 border-amber-400/45 bg-gradient-to-r from-white/[0.06] via-white/[0.04] to-amber-500/15 hover:border-amber-300/70'
                    : 'border-white/12 bg-white/[0.05] hover:border-cyan-400/50'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-300">
                    <span className="font-semibold text-cyan-400">ARENA #{d.num}</span>
                    <span aria-hidden="true">·</span>
                    <span>General {d.generalTrackNum}</span>
                    <span aria-hidden="true">·</span>
                    <span>Expert {d.expertTrackNum}</span>
                    <span aria-hidden="true">·</span>
                    <span>Arena {d.arenaTrackNum}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] font-semibold whitespace-nowrap ${
                        isFifth
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-200'
                          : 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200'
                      }`}
                    >
                      {d.rolloutStatus ?? (isFifth ? 'V1.0 Live Dec 16 Gen · Dec 20 Expert' : 'Mid-Jan – Mar 2027 Sequential Unlock')}
                    </span>
                    <CardSparkVisual
                      variant="orbit"
                      accent={isFifth ? 'amber' : 'cyan'}
                    />
                  </div>
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  #{d.num} {d.name}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">{d.topics}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. THE 3-TIER TRACK BREAKDOWN (TRACKS #01 TO #15) — 60% Crisp White Surface */}
      <section
        id="three-tier-breakdown"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="expectation"
          eyebrow="SECTION 02 · LAYER A, LAYER B & LAYER C"
          caption="Three-Tier Domain Rating Separation & Settlement Windows"
        />
        <SectionHeading
          id="three-tier-breakdown"
          title="The 3-Tier Track Breakdown (Tracks #01 to #15)"
          lead="Every arena maintains three strictly separated rating layers so high-speed computation, deductive Olympiad proof writing, and overall domain strength remain transparent and verifiable."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/75 p-5 transition-colors hover:border-sky-300">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
                LAYER A · TRACKS #01–#05
              </div>
              <CardSparkVisual variant="spark" accent="cyan" />
            </div>
            <div
              data-gsap="counter"
              data-target="200"
              data-prefix="General ELO · Starts at "
              data-final="General ELO · Starts at 200"
              className="font-mono text-2xl font-bold text-[#0284C7] tabular-nums"
            >
              General ELO · Starts at 200
            </div>
            <p className="text-sm leading-relaxed text-[#475569]">
              <strong className="text-[#0F172A]">Measures:</strong> High-speed calculation,
              estimation, and time management.
            </p>
            <p className="text-sm leading-relaxed text-[#475569]">
              <strong className="text-[#0F172A]">Rated Triggers:</strong> Weekly General Mode
              contests (V1.0 Dec 16–19 launches Pure General + Mixed #05 only via TRK-05; Arenas
              #01–#04 follow sequentially Mid-Jan – Mar 2027), Ranked Arena Duels (1–120 mins, 2–10
              players), 15-min URL Direct Rival Challenges, and 12 Shadow Bots with ELO ≥ solver&apos;s
              live Arena ELO.
            </p>
            <p className="text-sm leading-relaxed text-[#475569]">
              <strong className="text-[#0F172A]">Settlement Timeline:</strong> Gradual settlement
              between <span className="font-mono font-semibold text-[#0284C7]">T+30m</span> and{' '}
              <span className="font-mono font-semibold text-[#0284C7]">T+3h</span> post-contest
              (allowing a 3-hour Answer-Key appeal resolution window).
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/75 p-5 transition-colors hover:border-indigo-300">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#4F46E5]">
                LAYER B · TRACKS #06–#10
              </div>
              <CardSparkVisual variant="layers" accent="indigo" />
            </div>
            <div className="font-mono text-2xl font-bold text-[#4F46E5]">
              Expert ELO · Starts at 0
            </div>
            <p className="text-sm leading-relaxed text-[#475569]">
              <strong className="text-[#0F172A]">Measures:</strong> Pure Olympiad-grade deductive
              proof writing, logical rigor, and peer flaw detection (&quot;Find the Flaw&quot;).
            </p>
            <p className="text-sm leading-relaxed text-[#475569]">
              <strong className="text-[#0F172A]">Rated Triggers &amp; Rollout:</strong> Mixed
              Olympiad Expert Mode (<span className="font-mono font-semibold">TRK-10</span>, Seed
              0) unlocks <strong className="text-[#0F172A]">Dec 20, 2026</strong> alongside Arithmo
              Forge (Portal #10); Tracks #06–#09 unlock sequentially Mid-Jan – Mar 2027 (0–7 rubric,
              2–5 decay, peer hacking bonuses/penalties).
            </p>
            <p className="text-sm leading-relaxed text-[#475569]">
              <strong className="text-[#0F172A]">Settlement Timeline:</strong> Final settlement at{' '}
              <span className="font-mono font-semibold text-[#4F46E5]">T+12h</span> (following a
              6-hour room-based hacking phase + 6-hour server &amp; appeal arbitration).
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-xl border border-emerald-200 bg-emerald-50/40 p-5">
          <div className="font-mono text-xs font-semibold tracking-wider text-[#059669]">
            LAYER C · TRACKS #11–#15 · WEIGHTED (70/30) ARENA ELO (NON-MONOTONIC · STARTS AT 60)
          </div>
          <FormulaBox
            formula="Arena ELO = Math.round((0.70 × Expert ELO) + (0.30 × General ELO))"
            copyLabel="Copied to clipboard"
            accent="emerald"
          >
            <div className="flex flex-wrap items-center gap-2.5 text-sm sm:text-base font-bold">
              <span>Arena Weighted (70/30)</span>
              <span>=</span>
              <span className="rounded-md border border-emerald-400/40 bg-emerald-500/10 px-2.5 py-1 text-emerald-300">
                round(
              </span>
              <span className="rounded-md border border-indigo-400/40 bg-indigo-500/10 px-2.5 py-1 text-indigo-300">
                (0.70 × Expert ELO)
              </span>
              <span>+</span>
              <span className="rounded-md border border-cyan-400/40 bg-cyan-500/10 px-2.5 py-1 text-cyan-300">
                (0.30 × General ELO)
              </span>
              <span className="rounded-md border border-emerald-400/40 bg-emerald-500/10 px-2.5 py-1 text-emerald-300">
                )
              </span>
            </div>
          </FormulaBox>
          <p className="text-sm leading-relaxed text-[#475569]">
            <strong className="text-[#0F172A]">Initial State &amp; Provisional Boost:</strong> Since{' '}
            <span className="font-mono font-semibold text-[#0284C7]">General ELO = 200</span> and{' '}
            <span className="font-mono font-semibold text-[#4F46E5]">Expert ELO = 0</span> at
            initialization, every Weighted (70/30) Domain Arena ELO starts at{' '}
            <span className="font-mono font-semibold text-[#059669]">
              round((0.70 × 0) + (0.30 × 200)) = 60
            </span>
            . Arena tracks are non-monotonic and apply a Codeforces-style{' '}
            <strong className="text-[#0F172A]">
              Provisional Boost during the first 3–4 contests
            </strong>{' '}
            with strict anti-smurfing protections.
          </p>
        </div>
      </section>

      {/* 3 & 4. UNIFIED WORKSPACE: SIMULATOR + 15-TRACK MATRIX + EXPECTATION + PROMOTION LADDER */}
      <CoreArenasWorkspace />

      {/* 5. INTERACTIVE HEAD-TO-HEAD ELO DELTA & K-FACTOR MATCH CALCULATOR */}
      <section
        id="h2h-match-calculator"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="hero"
          eyebrow="SECTION 05 · DUEL & CONTEST RATING SIMULATOR"
          caption="Head-to-Head ELO Delta & K-Factor Match Calculator"
        />
        <SectionHeading
          id="h2h-match-calculator"
          title="Head-to-Head ELO Delta & K-Factor Match Calculator"
          lead="Compute pre-match win probability, exact ELO delta, provisional 2× volatility boost, and segment boundary breakthroughs across General Mode and Expert Mode duels."
        />
        <HeadToHeadEloCalculator />
      </section>

      {/* 6. 5-TAB ARENA DOMAIN DEEP-DIVE & SAMPLE PROBLEM TELEMETRY */}
      <section
        id="domain-deep-dive"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="core-arenas"
          eyebrow="SECTION 06 · 5-ARENA DOMAIN PROFILES & 5-MATCH STREAKS"
          caption="Arena Domain Deep-Dive, Sample Olympiad Telemetry & 5-Match Streak Simulation"
        />
        <SectionHeading
          id="domain-deep-dive"
          title="Arena Domain Deep-Dive & Sample Problem Telemetry Cards"
          lead="Explore curated domain specs for #01 Number Theory, #02 Algebra, #03 Geometry, #04 Combinatorics & Permutation, and #05 Mixed Olympiad with segment progression caps and simulated 5-match streak curves."
        />
        <ArenaDomainDeepDive />
      </section>

      {/* 7. SETTLEMENT WINDOW & ARBITRATION TIMELINE EXPLORER */}
      <section
        id="arena-settlement-timeline"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="expectation"
          eyebrow="SECTION 07 · POST-CONTEST SETTLEMENT CLOCKS"
          caption="General T+30m–3h Answer-Key Appeals vs Expert T+12h Find-the-Flaw Phases"
        />
        <SectionHeading
          id="arena-settlement-timeline"
          title="Settlement Window & Appeal Arbitration Explorer"
          lead="Inspect exact settlement checkpoints from contest close through answer-key appeal windows, 6-hour room hacking phases, and final rating ledger commits."
        />
        <SettlementTimelineExplorer />
      </section>
    </div>
  );
}
