import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, ExternalLink, Play } from 'lucide-react';
import {
  DYNAMIC_EXPECTATION_MODELS,
  ECOSYSTEM_PORTAL_STATUSES,
  ROUTES,
  SITE_META,
  STAGED_ROLLOUT_PHASES,
} from '@/data/telemetry-registry';
import { TaxonomyMatrixTable } from '@/components/simulators/TaxonomyMatrixTable';
import { MasterCompositeSimulator } from '@/components/simulators/MasterCompositeSimulator';
import { HeadToHeadEloCalculator } from '@/components/simulators/HeadToHeadEloCalculator';
import { TelemetryFlowMap } from '@/components/simulators/TelemetryFlowMap';
import { SettlementTimelineExplorer } from '@/components/simulators/SettlementTimelineExplorer';
import { GovernanceAndFaqSection } from '@/components/simulators/GovernanceAndFaqSection';
import { FormulaBox } from '@/components/ui/FormulaBox';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CopyButton } from '@/components/ui/CopyButton';
import { buildCoreSchemaNodes, buildPageMetadata } from '@/data/seo-metadata';
import {
  CardSparkVisual,
  TelemetryHeroShowcase,
  TelemetrySectionBanner,
} from '@/components/ui/TelemetryVisuals';

export const metadata: Metadata = buildPageMetadata({
  title: 'Arithmo-Edge: 20-ELO Rating Telemetry Hub | Olympiad Edge',
  ogTitle: 'Arithmo-Edge: 20-ELO Rating Telemetry Hub | Olympiad Edge',
  description: ROUTES[0].description,
  path: '',
  image: 'telemetry-hero.jpg',
  imageAlt: 'Arithmo-Edge 20-ELO Rating Telemetry Hub Master Architecture',
  keywords: [
    '20-Track Taxonomy Matrix',
    'Master Composite Simulator',
    'Dynamic Expectation Engine',
    '14 Federated Portals',
  ],
});

export default function HomePage() {
  const core = buildCoreSchemaNodes({
    pageTitle: 'Arithmo-Edge: 20-ELO Rating Telemetry Hub | Olympiad Edge',
    description: ROUTES[0].description,
    path: '',
    image: 'telemetry-hero.jpg',
    imageCaption: 'Arithmo-Edge 20-ELO Rating Telemetry Hub constellation architecture',
    mainEntityId: `${SITE_META.canonicalBase}#webapp`,
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      ...core.nodes,
      {
        '@type': 'Dataset',
        '@id': `${SITE_META.canonicalBase}#dataset`,
        name: 'Arithmo-Edge 20-ELO Rating Telemetry Specification (Tracks #01–#20)',
        description:
          'Complete deterministic non-monotonic 20-track Olympiad rating specification covering Core 15 Arena ELOs (#01–#15, with Tracks #11–#15 computed via Weighted (70/30) round(0.70 × Expert + 0.30 × General) at Seed 60), Track #16 Overall All-Rounder RMS (Seed 240.00), Track #17 Championship ELO (Seed 0 with 500-baseline 6-contest calibration), Track #18 Contribution ELO (General only), Track #19 HQ Merit (HQ staff only), and Track #20 Dual-Layer Academy ELO across 100 Canonical Ranks.',
        url: SITE_META.canonicalBase,
        inLanguage: 'en-US',
        creator: { '@id': core.orgId },
        publisher: { '@id': core.orgId },
        keywords: [
          'TRK-01 to TRK-20',
          'Weighted (70/30) Arena ELO',
          'Non-Monotonic ELO',
          '100 Canonical Ranks',
        ],
      },
      {
        '@type': 'WebApplication',
        '@id': `${SITE_META.canonicalBase}#webapp`,
        name: 'Arithmo-Edge 20-ELO Telemetry Console',
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        url: SITE_META.canonicalBase,
        description: ROUTES[0].description,
        creator: { '@id': core.orgId },
        publisher: { '@id': core.orgId },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        featureList: [
          'Staged Rollout Phase 1 (Dec 16–19, 2026): V1.0 launches Core Portal (#00), Public Standings (#07), Mixed Olympiad (#05) General Mode (TRK-05, Seed 200), 2–10p Arena Duels (1–120m), 15-min URL Direct Rival, and 12 Shadow Bots',
          'Staged Rollout Phase 2 (Dec 20, 2026): Expert Mode (TRK-10, Seed 0) activates full Math.round(0.70 × Expert + 0.30 × General) Weighted (70/30) Arena ELO alongside Arithmo Forge (Portal #10) 5-pillar problem authoring',
          'December 2026 Mixed (#05) & custom seasonal contests only including the Dec 21–22 BdMO Special Warm-Up Championship; Mid-Jan – Mar 2027 sequential unlock of Subject Arenas #01–#04',
          'Track #16 Overall All-Rounder RMS Composite (Seed 240.00): 240 + RMS(Arena_ELO_i - 60) + 0.075 × (Championship + Active Member Academy)',
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_META.canonicalBase}#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How are Core Domain Arena ELOs (Tracks #11–#15) calculated?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Every Core Domain Arena ELO uses the Olympiad-prioritized Weighted (70/30) formula: Arena ELO = Math.round((0.70 × Expert ELO) + (0.30 × General ELO)). With General ELO initialized at 200 and Expert ELO at 0, every Domain Arena starts at 60, yielding a Track #16 Overall All-Rounder RMS baseline of 240.00. All 20 tracks are non-monotonic.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is the Arithmo-Edge staged rollout timeline from December 2026 to March 2027?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Dec 16–19, 2026 (V1.0) launches Core Portal (#00), Public Standings (#07), and Mixed Olympiad (#05) General Mode (TRK-05, Seed 200) alongside 2–10p Duels (1–120m), 15-min URL Direct Rival, and 12 Shadow Bots. On Dec 20, 2026, Expert Mode (TRK-10, Seed 0) unlocks to activate the full Weighted (70/30) Arena ELO alongside Arithmo Forge (Portal #10) for 5-pillar problem authoring. Throughout December 2026 (including the Dec 21–22 BdMO Special Warm-Up Championship), only Mixed Olympiad (#05) and custom seasonal contests operate. Starting Mid-January – March 2027, Subject Arenas #01–#04 unlock sequentially one by one over a 2-month window.',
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

      {/* Section 01: Deep Midnight Navy Hero Banner (30% Secondary Anchor) + Live Telemetry HUD Showcase */}
      <section
        id="overview"
        className="scroll-mt-24 rounded-2xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8 text-white shadow-lg"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] items-stretch gap-8">
          <div className="flex flex-col justify-center gap-5">
            <div className="font-mono text-xs tracking-wider text-cyan-400">
              OLYMPIAD EDGE · https://release.arithmoedge.com/rating/ · CANONICAL TELEMETRY HUB
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.14] tracking-tight text-white [text-wrap:balance]">
              Arithmo-Edge: 20-ELO Rating Telemetry Hub
            </h1>
            <p className="max-w-[70ch] text-sm sm:text-base leading-relaxed text-slate-300">
              Enterprise non-monotonic rating architecture engineered for deterministic Olympiad
              competition. Tracks 20 dynamic ELO signals across 5 General tracks, 5 Expert tracks,
              5 Weighted (70/30) Arena ELOs, RMS Overall All-Rounder (240.00), Championship
              (Seed 0 w/ 500-baseline 6-contest calibration), Contribution Wallet, 5-Tier HQ Merit,
              and Dual-Layer Academy ELO across 100 Canonical Ranks.
            </p>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-300">
              <span className="text-cyan-400">V1.0 Dec 16–19: #05 Mixed General + #00/#07</span>
              <span aria-hidden="true">·</span>
              <span className="text-indigo-300">Dec 20: Expert TRK-10 &amp; Forge #10</span>
              <span aria-hidden="true">·</span>
              <span className="text-amber-300">Mid-Jan – Mar 2027: #01–#04 Sequential</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-300">
              <span className="text-emerald-400">Zero Pay-to-Win Guarantee</span>
              <span aria-hidden="true">·</span>
              <span className="text-cyan-400">Anti-Farm Floor Shield</span>
              <span aria-hidden="true">·</span>
              <span className="text-indigo-300">
                Co-Founded by @rayaantasnim &amp; @jaleeshabib
              </span>
            </div>

            {/* Balanced 2x2 Hero Action Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <a
                href="#master-simulator"
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center gap-2 rounded-lg bg-[#06B6D4] px-4 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-cyan-300 whitespace-nowrap"
              >
                <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Launch 20-ELO Simulator</span>
              </a>
              <Link
                href="/core-arenas"
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center gap-2 rounded-lg border border-indigo-400/50 bg-[#4F46E5]/25 px-4 text-sm font-semibold text-white transition-colors hover:border-indigo-300 hover:bg-[#4F46E5]/40 whitespace-nowrap"
              >
                <span>Explore Core 15 Arenas →</span>
              </Link>
              <CopyButton
                text={SITE_META.canonicalBase}
                toastLabel="Copied to clipboard"
                label="Copy Canonical URL"
                className="max-[480px]:w-full border-cyan-500/40 bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/25"
              />
              <a
                href={SITE_META.sourceRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 max-[480px]:w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-medium text-slate-100 transition-colors hover:border-cyan-400/60 hover:text-white whitespace-nowrap"
              >
                <span>GitHub Source ↗</span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-300 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex items-center">
            <TelemetryHeroShowcase />
          </div>
        </div>
      </section>

      {/* Section 02: Complete 20-Track Taxonomy Matrix (Crisp 60% White Card) */}
      <section
        id="taxonomy-matrix"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="core-arenas"
          eyebrow="SECTION 02 · COMPLETE 20-TRACK SPECIFICATION"
          caption="Core 15 Arenas, Composite Macro, Championship, Merit & Dual-Layer Academy Matrix"
        />
        <SectionHeading
          id="taxonomy-matrix"
          title="02. Complete 20-Track Taxonomy Matrix"
          lead="Every rating across TRK-01–TRK-20 is non-monotonic and can both increase and decrease: Tracks #01–#05 General (Seed 200), Tracks #06–#10 Expert (Seed 0), Tracks #11–#15 Weighted (70/30) Arena ELOs (Seed 60 via Math.round(0.70 × Expert + 0.30 × General)), Track #16 Overall All-Rounder RMS (Seed 240.00), Track #17 Championship (Seed 0 w/ 500-baseline first 6 contests), Track #18 Contribution (General only), Track #19 HQ Merit (HQ staff only), and Track #20 Dual-Layer Academy ELO."
        />
        <TaxonomyMatrixTable />
      </section>

      {/* Section 03: Interactive Master 20-ELO Composite Simulator */}
      <section
        id="master-simulator"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="academy"
          eyebrow="SECTION 03 · REAL-TIME COMPOSITE TELEMETRY CONSOLE"
          caption="Live 5-Arena Radar Chart, Forge Gate (1500+) & World Cup Readiness"
        />
        <SectionHeading
          id="master-simulator"
          title="03. Interactive Master 20-ELO Composite Simulator"
          lead="Adjust all 5 General ELOs, 5 Expert ELOs, Championship ELO (0.075× weight), and Active Member Academy ELO (0.075× weight) to compute live Weighted (70/30) Arena ELOs, RMS Overall All-Rounder ELO (Seed 240.00), 1500+ Forge eligibility, and Top 128 World Cup readiness."
        />
        <MasterCompositeSimulator />
      </section>

      {/* Section 04: Dynamic System Expectation Engine */}
      <section
        id="expectation-engine"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="expectation"
          eyebrow="SECTION 04 · PRE-MATCH EXPECTATION PROBABILITY"
          caption="Dynamic System Expectation Engine: Single-Domain vs Mixed Olympiad"
        />
        <SectionHeading
          id="expectation-engine"
          title="04. Dynamic System Expectation Engine"
          lead="Rating updates never rely on isolated single-track scores. Subject Arenas (#01–#04) blend Arena ELO, Overall All-Rounder, and Last 6 Form, whereas Mixed Arena (#05) anchors on Overall All-Rounder, Championship ELO, and Last 6 Form."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {DYNAMIC_EXPECTATION_MODELS.map((m, idx) => (
            <div
              key={m.scope}
              className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-5 transition-colors hover:border-sky-300"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="font-mono text-xs font-semibold tracking-wider text-[#D97706]">
                  {m.scope}
                </div>
                <CardSparkVisual
                  variant="orbit"
                  accent={idx === 0 ? 'cyan' : 'amber'}
                />
              </div>
              <h3 className="font-display text-lg font-bold text-[#0F172A]">{m.domains}</h3>
              <p className="text-sm leading-relaxed text-[#475569]">{m.inputs}</p>
              <FormulaBox
                formula={m.formula}
                copyLabel="Copied to clipboard"
                accent="amber"
              />
              <p className="text-xs leading-relaxed text-slate-500">{m.rationale}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 05: Staged Rollout Roadmap, Portal Status & 6-Portal Directory */}
      <section
        id="portal-directory"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="championship"
          eyebrow="SECTION 05 · STAGED ROLLOUT & FEDERATED ARCHITECTURE"
          caption="Dec 2026 – Mar 2027 Rollout Roadmap, Edge Stack & 14 Federated Portals (1 Core + 13 Subsites)"
        />
        <SectionHeading
          id="portal-directory"
          title="05. Staged Rollout Roadmap, 14 Federated Portals &amp; Telemetry Directory"
          lead="Running on GitHub Pages + Cloudflare Workers + Firebase with Zero GitHub Actions in Live Flow, Cloudflare Worker Secret Vault, and a 98% Firestore Read-Shield across 14 Federated Portals (1 Core + 13 Subsites). Track our rollout from Dec 16–19 V1.0 to Mid-Jan – March 2027."
        />

        {/* Staged Rollout Roadmap (4 Phases) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {STAGED_ROLLOUT_PHASES.map((phase) => {
            const accentStyles =
              phase.accent === 'cyan'
                ? {
                    card: 'border-sky-200 bg-sky-50/45 hover:border-[#0284C7]',
                    eyebrow: 'text-[#0284C7]',
                    badge: 'border-sky-200 bg-white text-[#0284C7]',
                  }
                : phase.accent === 'indigo'
                  ? {
                      card: 'border-indigo-200 bg-indigo-50/45 hover:border-[#4F46E5]',
                      eyebrow: 'text-[#4F46E5]',
                      badge: 'border-indigo-200 bg-white text-[#4F46E5]',
                    }
                  : phase.accent === 'amber'
                    ? {
                        card: 'border-amber-200 bg-amber-50/50 hover:border-[#D97706]',
                        eyebrow: 'text-[#B45309]',
                        badge: 'border-amber-200 bg-white text-[#B45309]',
                      }
                    : {
                        card: 'border-emerald-200 bg-emerald-50/45 hover:border-[#059669]',
                        eyebrow: 'text-[#059669]',
                        badge: 'border-emerald-200 bg-white text-[#059669]',
                      };

            return (
              <div
                key={phase.id}
                className={`flex flex-col gap-3 rounded-xl border p-5 transition-colors ${accentStyles.card}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`font-mono text-xs font-bold tracking-wider ${accentStyles.eyebrow}`}>
                    {phase.phaseBadge}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold whitespace-nowrap ${accentStyles.badge}`}
                  >
                    {phase.dateWindow}
                  </span>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">{phase.title}</h3>
                  <span className="font-mono text-[11px] font-semibold text-slate-600">
                    {phase.statusLabel}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#475569]">{phase.summary}</p>
                <ul className="mt-auto grid grid-cols-1 gap-1.5 border-t border-slate-200/80 pt-3 font-mono text-[11px] text-[#334155]">
                  {phase.highlights.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Live Portal Status Badges (#00, #07, #10, #11/#13) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ECOSYSTEM_PORTAL_STATUSES.map((portal) => {
            const badgeClass =
              portal.accent === 'cyan'
                ? 'border-sky-200 bg-sky-50 text-[#0284C7]'
                : portal.accent === 'indigo'
                  ? 'border-indigo-200 bg-indigo-50 text-[#4F46E5]'
                  : portal.accent === 'emerald'
                    ? 'border-emerald-200 bg-emerald-50 text-[#059669]'
                    : 'border-amber-200 bg-amber-50 text-[#B45309]';

            return (
              <Link
                key={portal.portalCode}
                href={portal.href || '/'}
                className="group flex flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50/75 p-4 transition-all hover:border-[#0284C7] hover:bg-white hover:shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="font-mono text-[11px] font-bold text-[#0F172A]">
                    {portal.portalCode}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold whitespace-nowrap ${badgeClass}`}
                  >
                    {portal.statusBadge}
                  </span>
                </div>
                <div className="font-display text-base font-bold text-[#0F172A] group-hover:text-[#0284C7] transition-colors">
                  {portal.name}
                </div>
                <p className="text-xs leading-relaxed text-[#475569]">{portal.description}</p>
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ROUTES.filter((r) => r.id !== 'home').map((r) => (
            <Link
              key={r.id}
              href={r.href}
              className="group flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50/75 p-5 transition-all hover:border-[#0284C7] hover:bg-white hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
                  SUBFOLDER ROUTE · /{r.path}
                </div>
                <CardSparkVisual variant="spark" accent="cyan" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#0F172A] group-hover:text-[#0284C7] transition-colors">
                {r.label}
              </h3>
              <p className="text-sm leading-relaxed text-[#475569]">{r.fullTitle}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0284C7]">
                <span>Open Module</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}

          <div className="md:col-span-2 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/75 p-5 transition-colors hover:border-[#4F46E5]">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#4F46E5]">
                SISTER FEDERATED PORTALS
              </div>
              <CardSparkVisual variant="layers" accent="indigo" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              Olympiad Edge Ecosystem
            </h3>
            <p className="text-sm leading-relaxed text-[#475569]">
              Synchronized across live contest matchmaking and SDK telemetry versioning.
            </p>
            <div className="mt-auto flex flex-wrap gap-3 pt-1">
              {SITE_META.sisterPortals.map((p) => (
                <a
                  key={p.name}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-[#0F172A] shadow-xs transition-colors hover:border-[#0284C7] hover:text-[#0284C7] whitespace-nowrap"
                >
                  <span>{p.name} ↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 06: Interactive Head-to-Head ELO Delta & K-Factor Match Calculator */}
      <section
        id="h2h-calculator"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="hero"
          eyebrow="SECTION 06 · INTERACTIVE MATCH TELEMETRY"
          caption="Head-to-Head ELO Delta, Win Probability Gauge & K-Factor Match Calculator"
        />
        <SectionHeading
          id="h2h-calculator"
          title="06. Head-to-Head ELO Delta & K-Factor Match Calculator"
          lead="Test expected win probability, General vs Expert K-factor volatility, Codeforces-style Provisional Boost during the first 3–4 contests (with strict anti-smurfing protections), and exact rating delta updates before entering rated duels or weekly rounds."
        />
        <HeadToHeadEloCalculator />
      </section>

      {/* Section 07: Visual Telemetry Data Flow & Cross-Feed Architecture Map */}
      <section
        id="telemetry-flow-map"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="academy"
          eyebrow="SECTION 07 · CROSS-TRACK PROPAGATION ARCHITECTURE"
          caption="Visual Telemetry Data Flow & Cross-Feed Map (RMS Seed 240.00 + 0.075× Champ + 0.075× Active Acad)"
        />
        <SectionHeading
          id="telemetry-flow-map"
          title="07. Visual Telemetry Data Flow & Cross-Feed Architecture Map"
          lead="Inspect how Tracks #01–#15, Championship (#17), and Active Academy (#20) propagate through weighted links into Track #16 All-Rounder, Track #18 Contribution, Portal #10 Arithmo Forge, Top 128 World Cup, and Track #19 HQ."
        />
        <TelemetryFlowMap />
      </section>

      {/* Section 08: Contest Cadence & Settlement Window Explorer */}
      <section
        id="settlement-timeline"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="expectation"
          eyebrow="SECTION 08 · SETTLEMENT, CADENCE & ARBITRATION CLOCKS"
          caption="Mon–Thu Daily, Fri Flagship, Sat Special & Periodic Sunday Mega · T-30s Pre-Match Contract Lock"
        />
        <SectionHeading
          id="settlement-timeline"
          title="08. Contest Settlement Windows & Staged Rollout Explorer"
          lead="Trace exact pre-match contracts (T-30s Pre-Match Contract Lock & 5-Min Contract) and post-contest timelines across Mon–Thu Daily Arena Rounds, Fri Flagship Rounds, Sat Special Windows, and Periodic Sunday Mega Arena Contests."
        />
        <SettlementTimelineExplorer />
      </section>

      {/* Section 09: Anti-Farm Shield, Governance Protocol Matrix & Technical FAQ */}
      <section
        id="governance-faq"
        className="scroll-mt-24 flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      >
        <TelemetrySectionBanner
          imageKey="championship"
          eyebrow="SECTION 09 · INTEGRITY & FAIRNESS ARCHITECTURE"
          caption="Zero Pay-to-Win, No-Mixed Isolation, Dual-Handle Separation & Technical FAQ"
        />
        <SectionHeading
          id="governance-faq"
          title="09. Anti-Farm Shield, Governance Matrix & Technical FAQ"
          lead="Simulate live integrity rules governing normal rated matches, blocked Shadow Bot farming attempts, and appeal resolution windows alongside canonical engineering answers."
        />
        <GovernanceAndFaqSection />
      </section>
    </div>
  );
}
