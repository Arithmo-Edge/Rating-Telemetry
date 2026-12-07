import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  CONTRIBUTION_MILESTONES,
  HQ_MERIT_LADDER,
  ROUTES,
  SITE_META,
} from '@/data/telemetry-registry';
import { AntiFarmTester } from '@/components/simulators/AntiFarmTester';
import { ContributionWalletEstimator } from '@/components/simulators/ContributionWalletEstimator';
import { HqMeritLadderTracker } from '@/components/simulators/HqMeritLadderTracker';
import { HqAuditPipelineSimulator } from '@/components/simulators/HqAuditPipelineSimulator';
import { GovernanceAndFaqSection } from '@/components/simulators/GovernanceAndFaqSection';
import { SettlementTimelineExplorer } from '@/components/simulators/SettlementTimelineExplorer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { buildCoreSchemaNodes, buildPageMetadata } from '@/data/seo-metadata';
import {
  CardSparkVisual,
  SubpageHeroShowcase,
  TelemetrySectionBanner,
} from '@/components/ui/TelemetryVisuals';

export const metadata: Metadata = buildPageMetadata({
  title: '06. Contribution ELO, HQ Merit Ladder & Anti-Farm Shield',
  description: ROUTES[5].description,
  path: 'merit-elo/',
  image: 'academy-merit.jpg',
  imageAlt: 'Arithmo-Edge Contribution ELO (Track #18), HQ Merit Ladder (Track #19) & Anti-Farm Shield',
  keywords: [
    'Track #18 Contribution ELO',
    'Track #19 HQ Merit Ladder',
    'Mutual Exclusion TRK-18 vs TRK-19',
    '12 Shadow Bots',
    'Anti-Farm Shield',
    'Prime Sovereign',
    'Zero Pay-to-Win',
  ],
});

export default function MeritEloPage() {
  const core = buildCoreSchemaNodes({
    pageTitle: '06. Contribution ELO, HQ Merit Ladder & Anti-Farm Shield',
    description: ROUTES[5].description,
    path: 'merit-elo/',
    image: 'academy-merit.jpg',
    imageCaption: 'Contribution Wallet, 5-Tier HQ Merit Ladder & Shadow Bot Anti-Farm Shield',
    mainEntityId: `${SITE_META.canonicalBase}merit-elo/#webapp`,
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      ...core.nodes,
      {
        '@type': 'WebApplication',
        '@id': `${core.pageUrl}#webapp`,
        name: 'Contribution Wallet Estimator, HQ Merit Ladder & Anti-Farm Lock Tester',
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Any',
        url: core.pageUrl,
        description: ROUTES[5].description,
        creator: { '@id': core.orgId },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'DefinedTermSet',
        '@id': `${core.pageUrl}#hq-ladder`,
        name: '5-Tier HQ Merit Ladder (Track #19)',
        hasDefinedTerm: HQ_MERIT_LADDER.map((t) => ({
          '@type': 'DefinedTerm',
          name: `${t.tier} (${t.threshold})`,
          description: `${t.perk} — ${t.authority}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${core.pageUrl}#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Are Track #18 Contribution ELO and Track #19 HQ Merit ELO mutually exclusive?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Track #18 Contribution ELO is exclusively for General Members (Seed 0), while Track #19 HQ Merit ELO is exclusively for HQ Staff (Seed 100, zero backdated ELO). HQ contributions credit Track #19 directly without awarding Track #18.',
            },
          },
          {
            '@type': 'Question',
            name: 'How does the 12 Shadow Bot Anti-Farm Shield work?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Across the 12 AI Shadow Bots (Spark BOT 380 to Apex BOT 3140), any bot whose ELO is strictly below the solver’s live Domain Arena ELO is locked as Unrated (Anti-Farm Active). Only bots with ELO greater than or equal to the solver’s live Domain Arena ELO are unlocked as 100% Rated.',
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
        id="merit-hero"
        className="scroll-mt-24 rounded-2xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8 text-white shadow-lg"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] items-stretch gap-8">
          <div className="flex flex-col justify-center gap-4">
            <div className="font-mono text-xs tracking-wider text-emerald-400">
              ROUTE 06 · TRACK #18 · TRACK #19 · ANTI-FARM SHIELD
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-white [text-wrap:balance]">
              06. Contribution ELO, HQ Merit Ladder &amp; Anti-Farm Shield
            </h1>
            <p className="max-w-[70ch] text-sm sm:text-base leading-relaxed text-slate-300">
              Academic merit governance, strict HQ separation protocol, and deterministic
              anti-farming protection.
            </p>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 pt-1">
              <a
                href="#anti-farm-tester"
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center rounded-lg bg-[#06B6D4] px-4 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-cyan-300 whitespace-nowrap"
              >
                Open Anti-Farm Lock Tester
              </a>
              <Link
                href="/academy-elo"
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-medium text-slate-100 transition-colors hover:border-cyan-400/60 hover:text-white whitespace-nowrap"
              >
                ← 05. 20th Academy ELO
              </Link>
              <Link
                href="/"
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center rounded-lg border border-indigo-400/50 bg-[#4F46E5]/25 px-4 text-sm font-semibold text-white transition-colors hover:border-indigo-300 hover:bg-[#4F46E5]/40 whitespace-nowrap"
              >
                01. Home
              </Link>
            </div>
          </div>

          <div className="flex items-center">
            <SubpageHeroShowcase
              imageKey="academy"
              badge="ZERO PAY-TO-WIN GOVERNANCE"
              metricLabel="TRACKS #18 & #19"
              title="Contribution Wallet & HQ Merit Ladder"
              metricValue="100 → 1000+"
              caption="Tracks #18 & #19 · 5-Tier HQ Ladder · Shadow Bot Shield (380–3140)"
            />
          </div>
        </div>
      </section>

      {/* 2. TRACK #18 · CONTRIBUTION ELO (STARTS AT 0) */}
      <section
        id="contribution-elo"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="core-arenas"
          eyebrow="SECTION 02 · TRACK #18 CONTRIBUTION ECONOMY"
          caption="Blog-to-Lab, KaTeX Guidebooks, Arithmo Forge & Wallet Unlocks"
        />
        <SectionHeading
          id="contribution-elo"
          title="Track #18 · Contribution ELO (General Members Only · Non-Monotonic · Seed 0)"
          lead="General-members-only academic and community merit (mutually exclusive with Track #19 HQ Staff). Non-monotonic: during contests/hack phases 'Find the Flaw' hacks affect contest points, and post-contest outcomes increase TRK-18 on valid hacks and decrease it on failed hacks without triggering Blackhole flags."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50/75 p-5 transition-colors hover:border-sky-300">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
                ARITHMO SOCIALS (PORTAL #11) · BLOG-TO-LAB
              </div>
              <CardSparkVisual variant="spark" accent="cyan" />
            </div>
            <div className="font-mono text-2xl font-bold text-[#0284C7]">+5 Contribution ELO</div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              High-Quality Blog Publishing
            </h3>
            <p className="text-sm leading-relaxed text-[#475569]">
              Publishing a high-quality blog on Arithmo Socials (Portal #11) via Blog-to-Lab awards{' '}
              <span className="font-mono font-semibold text-[#0284C7]">+5 Contribution ELO</span>.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50/75 p-5 transition-colors hover:border-indigo-300">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#4F46E5]">
                STUDY RESOURCES
              </div>
              <CardSparkVisual variant="layers" accent="indigo" />
            </div>
            <div className="font-mono text-2xl font-bold text-[#4F46E5]">
              +2 Contribution ELO
            </div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              Official KaTeX Study Guidebook
            </h3>
            <p className="text-sm leading-relaxed text-[#475569]">
              Creating an official KaTeX Study Guidebook awards{' '}
              <span className="font-mono font-semibold text-[#4F46E5]">+2 Contribution ELO</span>.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50/75 p-5 transition-colors hover:border-emerald-300">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#059669]">
                PORTAL #10 (ARITHMO FORGE) · LAUNCHES DEC 20, 2026
              </div>
              <CardSparkVisual variant="orbit" accent="emerald" />
            </div>
            <div className="font-mono text-2xl font-bold text-[#059669]">Dynamic ELO · 5-Pillar</div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              Approved &amp; Audited 5-Pillar Problems
            </h3>
            <p className="text-sm leading-relaxed text-[#475569]">
              Launching <strong className="text-[#0F172A]">Dec 20, 2026</strong> alongside Mixed
              Expert Mode (TRK-10) ahead of major contests: submitting approved &amp; audited
              5-pillar problems to Portal #10 (Arithmo Forge) awards dynamic Contribution ELO.
              Find-the-Flaw hacks alter contest points during contests and shift TRK-18 post-contest
              (+ on valid hacks, − on failed hacks) without triggering Blackhole flags.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50/75 p-5 transition-colors hover:border-amber-300">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#D97706]">
                INSTITUTIONAL CROSS-FEED
              </div>
              <CardSparkVisual variant="spark" accent="amber" />
            </div>
            <div className="font-mono text-2xl font-bold text-[#D97706]">10% (0.10×)</div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              Member Academy ELO Feed
            </h3>
            <p className="text-sm leading-relaxed text-[#475569]">
              Exactly{' '}
              <span className="font-mono font-semibold text-[#D97706]">
                10% (0.10 × Member Academy ELO)
              </span>{' '}
              automatically feeds into Contribution ELO from{' '}
              <Link
                href="/academy-elo"
                className="font-semibold text-[#0284C7] underline hover:text-sky-800"
              >
                Track #20
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50/75 p-5 transition-colors hover:border-emerald-300">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#059669]">
                ARITHMO WALLET CREDIT UNLOCKS
              </div>
              <CardSparkVisual variant="shield" accent="emerald" />
            </div>
            <div className="font-mono text-2xl font-bold text-[#059669]">
              +50 · +100 · +250 · +500
            </div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              Progressive Wallet Credit Milestones
            </h3>
            <p className="text-sm leading-relaxed text-[#475569]">
              Free Arithmo Wallet credits unlock progressively at{' '}
              <span className="font-mono font-semibold text-[#059669]">+50</span>,{' '}
              <span className="font-mono font-semibold text-[#059669]">+100</span>,{' '}
              <span className="font-mono font-semibold text-[#059669]">+250</span>, and{' '}
              <span className="font-mono font-semibold text-[#059669]">+500</span> Contribution ELO
              milestones.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50/75 p-5 transition-colors hover:border-sky-300">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
                HEADQUARTERS (HQ) ENTRY THRESHOLD
              </div>
              <CardSparkVisual variant="shield" accent="cyan" />
            </div>
            <div className="font-mono text-2xl font-bold text-[#0284C7]">+200 + 6 Clean</div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">HQ Induction Gate</h3>
            <p className="text-sm leading-relaxed text-[#475569]">
              Reaching <span className="font-mono font-semibold text-[#0284C7]">+200 Contribution ELO</span>{' '}
              combined with{' '}
              <span className="font-mono font-semibold text-[#0284C7]">
                6 consecutive clean matches
              </span>{' '}
              and{' '}
              <span className="font-mono font-semibold text-[#0284C7]">
                Prime Sovereign approval
              </span>{' '}
              unlocks eligibility to enter Headquarters (HQ).
            </p>
          </div>
        </div>

        {/* Interactive Contribution & Wallet Estimator */}
        <ContributionWalletEstimator />

        {/* Contribution Milestones Table (Responsive Vertical Cards <768px) */}
        <div className="w-full md:overflow-x-auto lg:overflow-visible md:rounded-xl md:border md:border-slate-200 md:bg-white md:shadow-sm">
          <table className="telemetry-table block md:table w-full md:min-w-[680px] lg:min-w-full border-separate border-spacing-0 text-left text-sm">
            <thead className="hidden md:table-header-group lg:sticky lg:top-16 z-20 bg-slate-900 text-white">
              <tr className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-100">
                <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 whitespace-nowrap rounded-tl-xl">
                  Milestone
                </th>
                <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 text-right whitespace-nowrap">
                  Contribution Threshold
                </th>
                <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 whitespace-nowrap">
                  Reward / Gate
                </th>
                <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 rounded-tr-xl">
                  Requirement
                </th>
              </tr>
            </thead>
            <tbody className="block md:table-row-group">
              {CONTRIBUTION_MILESTONES.map((m) => (
                <tr
                  key={m.tier}
                  className="block md:table-row rounded-xl border border-slate-200/90 bg-white p-4 mb-3.5 shadow-sm transition-colors hover:bg-sky-50/70 md:rounded-none md:border-0 md:p-0 md:mb-0 md:shadow-none"
                >
                  {/* Mobile Vertical Card (<768px) */}
                  <td colSpan={4} className="block md:hidden border-0 p-0">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <strong className="font-display text-base font-bold text-[#0F172A]">
                          {m.tier}
                        </strong>
                        <span className="inline-flex items-center rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-xs font-bold text-[#059669] tabular-nums">
                          {m.delta}
                        </span>
                      </div>
                      <div className="text-sm font-medium text-[#0284C7]">{m.label}</div>
                      <div className="rounded-lg border border-slate-200/80 bg-slate-50 p-3 text-xs text-[#475569]">
                        {m.requirement}
                      </div>
                    </div>
                  </td>

                  {/* Desktop Cells (>=768px) */}
                  <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 font-semibold text-[#0F172A] whitespace-nowrap">
                    {m.tier}
                  </td>
                  <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 text-right font-mono text-xs font-bold text-[#059669] tabular-nums whitespace-nowrap">
                    {m.delta}
                  </td>
                  <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 text-[#0F172A]">
                    {m.label}
                  </td>
                  <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 text-[#475569]">
                    {m.requirement}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. TRACK #19 · HQ ELO & THE 5-TIER MERIT LADDER */}
      <section
        id="hq-merit-ladder"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="championship"
          eyebrow="SECTION 03 · TRACK #19 HQ GOVERNANCE"
          caption="Mutual Exclusion Protocol (TRK-18 vs TRK-19) & 5-Tier Dynamic HQ Ladder (100+ to 1000+)"
        />
        <SectionHeading
          id="hq-merit-ladder"
          title="Track #19 · HQ Merit ELO &amp; The 5-Tier Merit Ladder (HQ Staff Only · Seed 100)"
          lead="Mutual Exclusion & Dynamic HQ Governance: Regular members hold ONLY TRK-18, while HQ staff hold ONLY TRK-19 (no TRK-18; HQ contributions credit TRK-19 directly). Non-monotonic: system slashes apply for poor problem-setting or abuse of power, while ONLY the Prime Sovereign promotes, demotes, or expels HQ members."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50/75 p-5 transition-colors hover:border-indigo-300">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#4F46E5]">
                MUTUAL EXCLUSION · TRK-18 vs TRK-19
              </div>
              <CardSparkVisual variant="layers" accent="indigo" />
            </div>
            <div className="font-mono text-3xl font-bold text-[#4F46E5]">Starts at 100</div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              HQ Staff Hold TRK-19 Only
            </h3>
            <p className="text-sm leading-relaxed text-[#475569]">
              HQ staff do not hold Track #18—HQ contributions credit Track #19 directly starting at{' '}
              <span className="font-mono font-semibold text-[#4F46E5]">100</span> with zero backdated
              HQ ELO.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50/75 p-5 transition-colors hover:border-amber-300">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#D97706]">
                NON-MONOTONIC HQ GOVERNANCE
              </div>
              <CardSparkVisual variant="shield" accent="amber" />
            </div>
            <div className="font-mono text-3xl font-bold text-[#D97706]">Prime Sovereign Only</div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              System Slashes &amp; Sovereign Authority
            </h3>
            <p className="text-sm leading-relaxed text-[#475569]">
              The system can slash TRK-19 HQ Merit ELO for poor problem-setting or abuse of power,
              while ONLY the <strong className="text-[#0F172A]">Prime Sovereign</strong> holds
              authority to promote, demote, or expel HQ members.
            </p>
          </div>
        </div>

        {/* Visual 5-Tier HQ Progression Tracker */}
        <HqMeritLadderTracker />

        {/* HQ Merit Ladder Table (Responsive Vertical Cards <768px) */}
        <div className="w-full md:overflow-x-auto lg:overflow-visible md:rounded-xl md:border md:border-slate-200 md:bg-white md:shadow-sm">
          <table className="telemetry-table block md:table w-full md:min-w-[680px] lg:min-w-full border-separate border-spacing-0 text-left text-sm">
            <thead className="hidden md:table-header-group lg:sticky lg:top-16 z-20 bg-slate-900 text-white">
              <tr className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-100">
                <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 whitespace-nowrap rounded-tl-xl">
                  Tier &amp; Rank
                </th>
                <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 whitespace-nowrap">
                  HQ ELO Threshold
                </th>
                <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 whitespace-nowrap">
                  Unlocked Benefit
                </th>
                <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 rounded-tr-xl">
                  Responsibilities &amp; Authority
                </th>
              </tr>
            </thead>
            <tbody className="block md:table-row-group">
              {HQ_MERIT_LADDER.map((t) => (
                <tr
                  key={t.tier}
                  className="block md:table-row rounded-xl border border-slate-200/90 bg-white p-4 mb-3.5 shadow-sm transition-colors hover:bg-sky-50/70 md:rounded-none md:border-0 md:p-0 md:mb-0 md:shadow-none"
                >
                  {/* Mobile Vertical Card (<768px) */}
                  <td colSpan={4} className="block md:hidden border-0 p-0">
                    <div className="flex flex-col gap-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <strong className="font-display text-base font-bold text-[#0F172A]">
                          {t.tier}
                        </strong>
                        <span className="inline-flex items-center rounded-md border border-sky-200 bg-sky-50 px-2.5 py-0.5 font-mono text-xs font-bold text-[#0284C7]">
                          {t.threshold}
                        </span>
                      </div>
                      <div className="inline-flex w-fit items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-xs font-bold text-[#059669]">
                        {t.perk}
                      </div>
                      <div className="rounded-lg border border-slate-200/80 bg-slate-50 p-3 text-xs leading-relaxed text-[#475569]">
                        {t.authority}
                      </div>
                    </div>
                  </td>

                  {/* Desktop Cells (>=768px) */}
                  <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 font-semibold text-[#0F172A] whitespace-nowrap">
                    {t.tier}
                  </td>
                  <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 font-mono text-xs font-bold text-[#0284C7] whitespace-nowrap">
                    {t.threshold}
                  </td>
                  <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 font-mono text-xs font-bold text-[#059669] whitespace-nowrap">
                    {t.perk}
                  </td>
                  <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 text-[#475569]">
                    {t.authority}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. ANTI-FARMING SHIELD & ZERO-IMPACT PROTECTION */}
      <section
        id="anti-farm-tester"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="expectation"
          eyebrow="SECTION 04 · ANTI-FARMING PROTOCOL"
          caption="12 Shadow Bots (380 Spark BOT → 3140 Apex BOT) & Hard Unrated Lock"
        />
        <SectionHeading
          id="anti-farm-tester"
          title="Anti-Farming Shield & Zero-Impact Protection"
          lead="Covers the 12 AI Shadow Bots spanning from Spark BOT (380) up to Apex BOT (3140). If Bot ELO < Solver Arena ELO, the match is mandatorily locked as Unrated. The match becomes 100% Rated only when Bot ELO ≥ Solver Arena ELO."
        />
        <AntiFarmTester />
      </section>

      {/* 5. HQ INDUCTION READINESS & PRIME SOVEREIGN AUDIT SIMULATOR */}
      <section
        id="hq-audit-pipeline"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="academy"
          eyebrow="SECTION 05 · TRK-18 ↔ TRK-19 MUTUAL EXCLUSION PIPELINE"
          caption="Direct TRK-19 Role Transition, Dynamic System Slashes & Sovereign Approval"
        />
        <SectionHeading
          id="hq-audit-pipeline"
          title="HQ Induction Readiness & Prime Sovereign Audit Simulator"
          lead="Evaluate eligibility across the +200 Contribution ELO gate, 6 consecutive clean matches, and Prime Sovereign approval to simulate role transition from TRK-18 (General Only) exclusively into non-monotonic TRK-19 (HQ Staff Only)."
        />
        <HqAuditPipelineSimulator />
      </section>

      {/* 6. ANTI-FARM SHIELD, GOVERNANCE PROTOCOL MATRIX & TECHNICAL FAQ */}
      <section
        id="merit-governance-faq"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="hero"
          eyebrow="SECTION 06 · GOVERNANCE SCENARIOS & TECHNICAL FAQ"
          caption="Normal Rated Matches, Farming Locks, Appeal Windows & Policy Reference"
        />
        <SectionHeading
          id="merit-governance-faq"
          title="Anti-Farm Shield & Governance Protocol Matrix + FAQ"
          lead="Switch between Normal Match, Blocked Farming Attempt, and Appeal Resolution scenarios to inspect real-time protocol enforcement."
        />
        <GovernanceAndFaqSection />
      </section>

      {/* 7. SUNDAY MEGA AUDIT & SETTLEMENT TIMELINE */}
      <section
        id="merit-settlement-timeline"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="championship"
          eyebrow="SECTION 07 · AUDIT & ARBITRATION CLOCKS"
          caption="Sunday Mega Total + 1 Audit & Appeal Resolution Timelines"
        />
        <SectionHeading
          id="merit-settlement-timeline"
          title="Sunday Mega Audit & Settlement Window Explorer"
          lead="Inspect how Sunday Mega Total + 1 audits, Expert Mode 6h Find-the-Flaw phases, and answer-key appeal windows synchronize with Track #18 and Track #19."
        />
        <SettlementTimelineExplorer />
      </section>
    </div>
  );
}
