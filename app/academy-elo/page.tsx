import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ACADEMY_DIVISIONS, ROUTES, SITE_META } from '@/data/telemetry-registry';
import { AcademyInstitutionalSimulator } from '@/components/simulators/AcademyInstitutionalSimulator';
import { DualHandlePreviewer } from '@/components/simulators/DualHandlePreviewer';
import { TelemetryFlowMap } from '@/components/simulators/TelemetryFlowMap';
import { AcademyClashSimulator } from '@/components/simulators/AcademyClashSimulator';
import { GovernanceAndFaqSection } from '@/components/simulators/GovernanceAndFaqSection';
import { FormulaBox } from '@/components/ui/FormulaBox';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { buildCoreSchemaNodes, buildPageMetadata } from '@/data/seo-metadata';
import {
  CardSparkVisual,
  SubpageHeroShowcase,
  TelemetrySectionBanner,
} from '@/components/ui/TelemetryVisuals';

export const metadata: Metadata = buildPageMetadata({
  title: '05. 20th Academy ELO: Dual-Layer Institutional Architecture (Track #20)',
  description: ROUTES[4].description,
  path: 'academy-elo/',
  image: 'academy-merit.jpg',
  imageAlt: 'Arithmo-Edge Track #20 Dual-Layer Institutional Academy ELO Architecture',
  keywords: [
    'Track #20 Academy ELO',
    'Dual-Handle Isolation',
    '@username-academyname',
    'Group Academy ELO',
    'Member Academy ELO',
    'Rising Guild',
    'Premier League',
    'Sovereign Citadel',
  ],
});

export default function AcademyEloPage() {
  const core = buildCoreSchemaNodes({
    pageTitle: '05. 20th Academy ELO: Dual-Layer Institutional Architecture (Track #20)',
    description: ROUTES[4].description,
    path: 'academy-elo/',
    image: 'academy-merit.jpg',
    imageCaption: 'Dual-Layer Institutional & Member Academy ELO Lattice (Track #20)',
    mainEntityId: `${SITE_META.canonicalBase}academy-elo/#webapp`,
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      ...core.nodes,
      {
        '@type': 'WebApplication',
        '@id': `${core.pageUrl}#webapp`,
        name: '20th Academy ELO Dual-Layer Institutional & Clash Simulator',
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Any',
        url: core.pageUrl,
        description: ROUTES[4].description,
        creator: { '@id': core.orgId },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'DefinedTermSet',
        '@id': `${core.pageUrl}#divisions`,
        name: 'Group Academy ELO Divisions (Layer 1)',
        hasDefinedTerm: ACADEMY_DIVISIONS.map((d) => ({
          '@type': 'DefinedTerm',
          name: `${d.num} · ${d.name}`,
          description: `Group Academy ELO Band ${d.rangeLabel} (${d.capLabel})`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${core.pageUrl}#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How does Dual-Handle Isolation protect personal ELO ratings?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Institutional handles (@username-academyname) are bound strictly to Inter-Academy Clashes, academy rosters, and internal Academy Contests, isolating personal @username matchmaking and rating history from institutional roster shifts.',
            },
          },
          {
            '@type': 'Question',
            name: 'What happens to the 0.075× Member Academy ELO contribution when a member leaves an academy?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Member Academy ELO feeds 0.075× into Track #16 Overall All-Rounder ELO strictly while academy membership is active, and freezes immediately upon leaving or removal.',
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
      {/* 1. HERO & DUAL-HANDLE ISOLATION PROTOCOL (30% Midnight Navy Anchor) */}
      <section
        id="academy-hero"
        className="scroll-mt-24 flex flex-col gap-7 rounded-2xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8 text-white shadow-lg"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] items-stretch gap-8">
          <div className="flex flex-col justify-center gap-4">
            <div className="font-mono text-xs tracking-wider text-indigo-300">
              ROUTE 05 · TRACK #20 · DUAL-LAYER ACADEMY TELEMETRY
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-white [text-wrap:balance]">
              05. 20th Academy ELO: Dual-Layer Institutional Architecture (Track #20)
            </h1>
            <p className="max-w-[70ch] text-sm sm:text-base leading-relaxed text-slate-300">
              Two-tier institutional and member rating telemetry governed by strict dual-handle
              isolation.
            </p>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 pt-1">
              <a
                href="#institutional-simulator"
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center rounded-lg bg-[#06B6D4] px-4 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-cyan-300 whitespace-nowrap"
              >
                Open Institutional Simulator
              </a>
              <Link
                href="/championship-elo"
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-medium text-slate-100 transition-colors hover:border-cyan-400/60 hover:text-white whitespace-nowrap"
              >
                ← 04. Championship (Seed 0)
              </Link>
              <Link
                href="/merit-elo"
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center rounded-lg border border-indigo-400/50 bg-[#4F46E5]/25 px-4 text-sm font-semibold text-white transition-colors hover:border-indigo-300 hover:bg-[#4F46E5]/40 whitespace-nowrap"
              >
                06. Contribution, HQ &amp; Anti-Farm →
              </Link>
            </div>
          </div>

          <div className="flex items-center">
            <SubpageHeroShowcase
              imageKey="academy"
              badge="DUAL-HANDLE ISOLATION PROTOCOL"
              metricLabel="TRACK #20 DUAL LAYER"
              title="Group & Member Institutional ELO"
              metricValue="0.075× / 10%"
              caption="Non-Monotonic · Active Membership 0.075× → Track #16 (Freezes on Exit)"
            />
          </div>
        </div>

        {/* Interactive Dual-Handle Identity Generator */}
        <DualHandlePreviewer />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2.5 rounded-xl border border-white/12 bg-white/[0.05] p-5 transition-colors hover:border-cyan-400/50">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-cyan-400">
                INSTITUTIONAL ACCOUNT HANDLE
              </div>
              <CardSparkVisual variant="layers" accent="cyan" />
            </div>
            <div className="font-mono text-xl sm:text-2xl font-bold text-cyan-300 break-all">
              @username-academyname
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Dedicated institutional identity bound strictly to Inter-Academy Clashes, academy
              rosters, and internal Academy Contests.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 rounded-xl border border-white/12 bg-white/[0.05] p-5 transition-colors hover:border-indigo-400/50">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-indigo-300">
                PERSONAL INDIVIDUAL ACCOUNT HANDLE
              </div>
              <CardSparkVisual variant="shield" accent="indigo" />
            </div>
            <div className="font-mono text-xl sm:text-2xl font-bold text-indigo-300">
              @username
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Personal solver identity remains strictly isolated in matchmaking and administrative
              telemetry so institutional roster shifts never corrupt individual personal history.
            </p>
          </div>
        </div>
      </section>

      {/* 2. LAYER 1 — GROUP ACADEMY ELO (INSTITUTIONAL RATING & 3 DIVISIONS) */}
      <section
        id="group-academy-layer"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="academy"
          eyebrow="SECTION 02 · LAYER 1 INSTITUTIONAL RATING"
          caption="Group Academy ELO Formula & 3 Upper-Capped Divisions"
        />
        <SectionHeading
          id="group-academy-layer"
          title="Layer 1 — Group Academy ELO (Institutional Rating & 3 Divisions)"
          lead="Institutional standing combines upper-half roster depth, live Group Clash outcomes, and top-three anchor strength into a single Group Academy ELO governed by three upper-capped divisions."
        />

        <FormulaBox
          formula="Group Academy ELO = Avg(Top 50% Roster All-Rounder ELO) + Group Clash ELO + Σ (k=1 to 3) [Top 3 Members' All-Rounder ELO]"
          copyText="Group Academy ELO = Avg(Top 50% Roster All-Rounder ELO) + Group Clash ELO + Sum(k=1 to 3)[Top 3 Members' All-Rounder ELO]"
          copyLabel="Copied to clipboard"
          accent="violet"
        />

        {/* Symmetrical 3-Column Divisions Grid (lg:grid-cols-3) */}
        <div className="collapse-at-992 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {ACADEMY_DIVISIONS.map((d) => {
            const isRising = d.name === 'Rising Guild';
            const isPremier = d.name === 'Premier League';
            const borderClass = isRising
              ? 'border-sky-200 hover:border-[#0284C7]'
              : isPremier
                ? 'border-indigo-200 hover:border-[#4F46E5]'
                : 'border-amber-200 hover:border-[#D97706]';
            const accentClass = isRising
              ? 'text-[#0284C7]'
              : isPremier
                ? 'text-[#4F46E5]'
                : 'text-[#D97706]';

            return (
              <div
                key={d.num}
                className={`flex flex-col gap-3 rounded-xl border bg-slate-50/75 p-5 transition-colors ${borderClass}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className={`font-mono text-xs font-semibold tracking-wider ${accentClass}`}>
                    {d.num.toUpperCase()}
                  </div>
                  <CardSparkVisual
                    variant="layers"
                    accent={isRising ? 'cyan' : isPremier ? 'indigo' : 'amber'}
                  />
                </div>
                <div className={`font-mono text-2xl sm:text-3xl font-bold tabular-nums ${accentClass}`}>
                  {d.capLabel}
                </div>
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  {d.num} · {d.name}
                </h3>
                <p className="text-sm text-[#475569]">
                  Group Academy ELO Band:{' '}
                  <span className="font-mono font-semibold text-[#0F172A]">{d.rangeLabel}</span>
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. LAYER 2 — MEMBER ACADEMY ELO (INDIVIDUAL INSTITUTIONAL MERIT) */}
      <section
        id="member-academy-layer"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <SectionHeading
          id="member-academy-layer"
          title="Layer 2 — Member Academy ELO (Individual Institutional Merit)"
          lead="Non-monotonic rating earned through official Inter-Academy Clashes and internal Academy Contests; Track #16 bonus applies ONLY while academy membership is active."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/75 p-5 transition-colors hover:border-sky-300">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
                CROSS-TRACK FEED 01 · TRACK #16 (ACTIVE ONLY)
              </div>
              <CardSparkVisual variant="spark" accent="cyan" />
            </div>
            <div className="font-mono text-3xl font-bold text-[#0284C7]">0.075× (Active)</div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              Active-Only Feed to Overall All-Rounder ELO
            </h3>
            <p className="text-sm leading-relaxed text-[#475569]">
              Member Academy ELO contributes{' '}
              <span className="font-mono font-semibold text-[#0284C7]">
                0.075 × Active Member Academy ELO
              </span>{' '}
              to{' '}
              <Link
                href="/all-rounder"
                className="font-semibold text-[#0284C7] underline hover:text-sky-800"
              >
                Track #16 (Overall All-Rounder ELO)
              </Link>{' '}
              ONLY while academy membership is active, freezing immediately upon leaving or removal.
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/75 p-5 transition-colors hover:border-emerald-300">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#059669]">
                CROSS-TRACK FEED 02 · TRACK #18 (NON-HQ ONLY)
              </div>
              <CardSparkVisual variant="spark" accent="emerald" />
            </div>
            <div className="font-mono text-3xl font-bold text-[#059669]">10% (0.10×)</div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              Automated Feed to Contribution ELO
            </h3>
            <p className="text-sm leading-relaxed text-[#475569]">
              Exactly{' '}
              <span className="font-mono font-semibold text-[#059669]">
                10% (0.10 × Member Academy ELO)
              </span>{' '}
              feeds into{' '}
              <Link
                href="/merit-elo"
                className="font-semibold text-[#059669] underline hover:text-emerald-800"
              >
                Track #18 (Contribution ELO)
              </Link>{' '}
              for non-HQ general members (mutually exclusive with Track #19).
            </p>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE GROUP ACADEMY ELO & DIVISION SIMULATOR */}
      <section
        id="institutional-simulator"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <SectionHeading
          id="institutional-simulator"
          title="Interactive Institutional & Member Academy Telemetry Simulator"
          lead="Test a mock academy roster to compute exact Group Academy ELO and institutional division classification, plus simulate individual Member Academy ELO cross-track feeds."
        />
        <AcademyInstitutionalSimulator />
      </section>

      {/* 5. VISUAL TELEMETRY DATA FLOW & CROSS-FEED ARCHITECTURE MAP */}
      <section
        id="academy-flow-map"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="hero"
          eyebrow="SECTION 05 · TRACK #20 DUAL-FEED ARCHITECTURE"
          caption="Visual Telemetry Data Flow: 0.075× Active → All-Rounder (#16) & 10% → Contribution (#18)"
        />
        <SectionHeading
          id="academy-flow-map"
          title="Visual Telemetry Data Flow & Cross-Feed Architecture Map"
          lead="Select the Academy ELO node or downstream targets to inspect how Member Academy ELO contributes 0.075× to Track #16 while active (freezing upon leaving or removal) and 10% into Track #18."
        />
        <TelemetryFlowMap />
      </section>

      {/* 6. INTER-ACADEMY CLASH & ROSTER PROMOTION SIMULATOR */}
      <section
        id="academy-clash-simulator"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="championship"
          eyebrow="SECTION 06 · INTER-ACADEMY CLASH TELEMETRY"
          caption="Simulate Institutional Clashes, Division Promotions & Dual-Handle Isolation"
        />
        <SectionHeading
          id="academy-clash-simulator"
          title="Inter-Academy Clash & Division Promotion Simulator"
          lead="Test how official Inter-Academy Clashes impact Group Clash ELO across Rising Guild (<=5,499), Premier League (<=8,999), and Sovereign Citadel (Unlimited) while updating Member Academy feeds."
        />
        <AcademyClashSimulator />
      </section>

      {/* 7. DUAL-HANDLE GOVERNANCE MATRIX & FAQ */}
      <section
        id="academy-governance"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="expectation"
          eyebrow="SECTION 07 · DUAL-HANDLE ISOLATION PROTOCOL"
          caption="Anti-Farm Shield, Dual-Handle Separation Matrix & Technical FAQ"
        />
        <SectionHeading
          id="academy-governance"
          title="Dual-Handle Isolation Governance & Technical FAQ"
          lead="Explore how institutional @username-academyname rosters remain sealed from personal @username matchmaking alongside canonical telemetry specifications."
        />
        <GovernanceAndFaqSection />
      </section>
    </div>
  );
}
