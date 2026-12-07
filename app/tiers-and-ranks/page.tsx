import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ROUTES,
  SITE_META,
} from '@/data/telemetry-registry';
import { TiersMasterOverviewTables } from '@/components/simulators/TiersMasterOverviewTables';
import { CoreArenasRankDeepDive } from '@/components/simulators/CoreArenasRankDeepDive';
import { MacroMeritRanksDeepDive } from '@/components/simulators/MacroMeritRanksDeepDive';
import { buildCoreSchemaNodes, buildPageMetadata } from '@/data/seo-metadata';
import { SubpageHeroShowcase } from '@/components/ui/TelemetryVisuals';

export const metadata: Metadata = buildPageMetadata({
  title: '07. ELO Tiers & Mathematical Rank Matrix',
  description: ROUTES[6].description,
  path: 'tiers-and-ranks/',
  image: 'core-arenas.jpg',
  imageAlt: 'Arithmo-Edge 100 Canonical ELO Ranks & Mathematical Rank Matrix',
  keywords: [
    '100 Canonical Ranks',
    '60 Core Arena Titles',
    '40 Non-Arena Tiers',
    'Mathematical Rank Matrix',
    'Singularity & Continuum 3000+',
  ],
});

const QUICK_JUMP_PILLS = [
  { href: '#core-arenas-ranks', label: '#01–#15 Core Arenas (60 Titles)' },
  { href: '#all-rounder-ranks', label: 'Track #16 · All-Rounder (10)' },
  { href: '#championship-ranks', label: 'Track #17 · Championship (8)' },
  { href: '#contribution-ranks', label: 'Track #18 · Contribution (7)' },
  { href: '#hq-merit-ranks', label: 'Track #19 · HQ Merit (5)' },
  { href: '#academy-ranks', label: 'Track #20 · Academy (3+7)' },
];

export default function TiersAndRanksPage() {
  const core = buildCoreSchemaNodes({
    pageTitle: '07. ELO Tiers & Mathematical Rank Matrix',
    description:
      'Complete canonical non-monotonic 20-track rank taxonomy featuring 100 Canonical Ranks (60 Core Olympiad Arena tiers governed by Weighted (70/30) Math.round((0.70 × Expert) + (0.30 × General)) at Seed 60 + 40 Non-Arena tiers), RMS Track #16 Overall All-Rounder (Seed 240.00), Portal #10 Arithmo Forge (Dec 20, 2026 launch), and staged rollout from Dec 16–19 #05 Mixed General to Mid-Jan – Mar 2027 sequential unlock of #01–#04.',
    path: 'tiers-and-ranks/',
    image: 'core-arenas.jpg',
    imageCaption: 'Complete 100 Canonical ELO Ranks & Divisions across Tracks #01–#20',
    pageType: 'CollectionPage',
    mainEntityId: `${SITE_META.canonicalBase}tiers-and-ranks/#dataset`,
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      ...core.nodes,
      {
        '@type': 'Dataset',
        '@id': `${core.pageUrl}#dataset`,
        name: 'Arithmo-Edge 100 Canonical ELO Ranks & Divisions Matrix',
        description: ROUTES[6].description,
        url: core.pageUrl,
        inLanguage: 'en-US',
        creator: { '@id': core.orgId },
        publisher: { '@id': core.orgId },
        keywords: [
          '60 Core Arena Ranks',
          '40 Non-Arena Ranks',
          '100 Canonical Ranks',
          'Tracks #01–#20',
        ],
      },
      {
        '@type': 'DefinedTermSet',
        '@id': `${core.pageUrl}#rank-partition`,
        name: '100 Canonical Ranks Partition across Tracks #01–#20',
        hasDefinedTerm: [
          {
            '@type': 'DefinedTerm',
            name: 'Core Olympiad Arenas (#01–#15)',
            description: '60 Canonical Arena Ranks (12 Rating Bands × 5 Disciplines)',
          },
          {
            '@type': 'DefinedTerm',
            name: 'Track #16 Overall All-Rounder',
            description: '10 Canonical Composite Tiers',
          },
          {
            '@type': 'DefinedTerm',
            name: 'Track #17 Championship ELO',
            description: '8 Canonical Championship Tiers',
          },
          {
            '@type': 'DefinedTerm',
            name: 'Track #18 Contribution ELO',
            description: '7 Canonical Contribution Tiers',
          },
          {
            '@type': 'DefinedTerm',
            name: 'Track #19 HQ Merit ELO',
            description: '5 Canonical HQ Staff Merit Tiers',
          },
          {
            '@type': 'DefinedTerm',
            name: 'Track #20 Dual-Layer Academy ELO',
            description: '3 Group Divisions + 7 Member Academy Ranks (10 Total)',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${core.pageUrl}#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How are the 100 Canonical Ranks distributed across the 20-ELO ecosystem?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'There are 60 Core Olympiad Arena titles (12 rating bands across 5 domain-isolated arenas governed by Weighted 70/30 Arena ELO) plus 40 Non-Arena tiers: 10 All-Rounder tiers (Track #16), 8 Championship tiers (Track #17), 7 Contribution tiers (Track #18), 5 HQ Merit tiers (Track #19), and 10 Academy tiers (3 Group Divisions + 7 Member Ranks in Track #20).',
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
      {/* 1. HERO & QUICK-JUMP ARCHITECTURE (30% Midnight Navy Anchor) */}
      <section
        id="tiers-hero"
        className="scroll-mt-24 flex flex-col gap-7 rounded-2xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8 text-white shadow-lg"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-stretch gap-8">
          <div className="flex flex-col justify-center gap-4">
            <div className="font-mono text-xs tracking-wider text-cyan-400">
              ROUTE 07 • 100 CANONICAL RANKS ACROSS 20-ELO ECOSYSTEM
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-white [text-wrap:balance]">
              07. ELO Tiers &amp; Mathematical Rank Matrix
            </h1>
            <p className="max-w-[70ch] text-sm sm:text-base leading-relaxed text-slate-300">
              Encyclopedic canonical rank directory governing all{' '}
              <strong className="text-white">100 Canonical ELO Ranks &amp; Divisions</strong>{' '}
              across Arithmo-Edge (all 20 tracks non-monotonic). The{' '}
              <strong className="text-cyan-300">60 Core Olympiad Arena titles</strong> derive from{' '}
              <strong className="font-mono text-cyan-300">
                Weighted (70/30) = Math.round((0.70 × Expert) + (0.30 × General))
              </strong>{' '}
              (Tracks #11–#15 from #01–#10), unified alongside{' '}
              <strong className="text-emerald-300">40 Non-Arena tiers</strong>: Track #16
              All-Rounder (10), Track #17 Championship (8), Track #18 Contribution (7), Track #19
              HQ Merit (5), and Track #20 Dual-Layer Academy (3 Divisions + 7 Member Ranks).
            </p>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-300">
              <span className="text-cyan-400">60 Core Arena Titles</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-400">1600+ Strategist &amp; 1500+ Forge Gates</span>
              <span aria-hidden="true">·</span>
              <span className="text-amber-300">3000+ Singularity &amp; Continuum</span>
            </div>

            {/* 6 Quick-Jump Anchor Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {QUICK_JUMP_PILLS.map((pill) => (
                <a
                  key={pill.href}
                  href={pill.href}
                  className="inline-flex items-center rounded-full border border-cyan-400/35 bg-white/5 px-3 py-1.5 font-mono text-xs font-medium text-cyan-200 transition-colors hover:border-cyan-300 hover:bg-cyan-500/20 hover:text-white whitespace-nowrap"
                >
                  {pill.label}
                </a>
              ))}
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 pt-2">
              <a
                href="#master-core-overview"
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center rounded-lg bg-[#06B6D4] px-4 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-cyan-300 whitespace-nowrap"
              >
                Explore 60 Arena Matrix
              </a>
              <Link
                href="/core-arenas"
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-medium text-slate-100 transition-colors hover:border-cyan-400/60 hover:text-white whitespace-nowrap"
              >
                ← 02. Core 15 Arenas
              </Link>
              <Link
                href="/"
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center rounded-lg border border-indigo-400/50 bg-[#4F46E5]/25 px-4 text-sm font-semibold text-white transition-colors hover:border-indigo-300 hover:bg-[#4F46E5]/40 whitespace-nowrap"
              >
                01. Home Telemetry Hub
              </Link>
            </div>
          </div>

          <div className="flex items-center">
            <SubpageHeroShowcase
              imageKey="core-arenas"
              badge="20-TRACK CANONICAL RANK SPEC"
              metricLabel="60 ARENA + 40 NON-ARENA TIERS"
              title="100 Canonical Ranks & Divisions"
              metricValue="100 Ranks"
              caption="Weighted (70/30) Arena ELO · 12 Bands × 5 Arenas + 40 Non-Arena (#16–#20)"
            />
          </div>
        </div>
      </section>

      {/* PART 1: MASTER OVERVIEW TABLES 1 & 2 */}
      <TiersMasterOverviewTables />

      {/* PART 2: 5 CORE OLYMPIAD ARENA MODULES (10 PAIRED SUB-SECTIONS) */}
      <CoreArenasRankDeepDive />

      {/* PART 3: MODULES 06–10 MACRO, MERIT & INSTITUTIONAL TRACKS (#16–#20) */}
      <MacroMeritRanksDeepDive />
    </div>
  );
}
