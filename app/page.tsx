import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, ExternalLink, Play } from 'lucide-react';
import {
  DYNAMIC_EXPECTATION_MODELS,
  ROUTES,
  SITE_META,
} from '@/data/telemetry-registry';
import { DynamicTelemetryCoreGlobe } from '@/components/three/ThreeViewportWrapper';
import { TaxonomyMatrixTable } from '@/components/simulators/TaxonomyMatrixTable';
import { MasterCompositeSimulator } from '@/components/simulators/MasterCompositeSimulator';
import { FormulaBox } from '@/components/ui/FormulaBox';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CopyButton } from '@/components/ui/CopyButton';

export const metadata: Metadata = {
  title: 'Arithmo-Edge: 20-ELO Rating Telemetry Hub | Olympiad Edge',
  description: ROUTES[0].description,
  alternates: {
    canonical: SITE_META.canonicalBase,
  },
};

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_META.canonicalBase}#organization`,
        name: 'Olympiad Edge — Arithmo-Edge',
        url: SITE_META.canonicalBase,
        foundingDate: '2026',
        sameAs: [
          SITE_META.sourceRepo,
          SITE_META.sisterPortals[0].url,
          SITE_META.sisterPortals[1].url,
        ],
        founder: SITE_META.founders.map((f) => ({
          '@type': 'Person',
          name: f.name,
          alternateName: f.handle,
        })),
      },
      {
        '@type': 'Dataset',
        '@id': `${SITE_META.canonicalBase}#dataset`,
        name: 'Arithmo-Edge 20-ELO Rating Telemetry Specification (Tracks #01–#20)',
        description:
          'Complete deterministic 20-track Olympiad rating specification covering Core 15 Arena ELOs (#01–#15), Track #16 Overall All-Rounder (500 seed), Track #17 500-Seed Championship ELO, Track #18 Contribution ELO, Track #19 HQ ELO 5-Tier Merit Ladder, and Track #20 Dual-Layer Academy ELO.',
        url: SITE_META.canonicalBase,
      },
    ],
  };

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 sm:px-6 py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Section 01: Hero + Interactive 3D 20-Node ELO Constellation Sphere */}
      <section
        id="overview"
        className="rounded-2xl border border-cyan-500/20 bg-[#111827]/75 p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] items-stretch gap-8">
          <div className="flex flex-col justify-center gap-5">
            <div className="font-mono text-xs tracking-wider text-cyan-400">
              OLYMPIAD EDGE · RAYAANTASNIM/RATING-TELEMETRY · CANONICAL TELEMETRY HUB
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.14] tracking-tight text-white [text-wrap:balance]">
              Arithmo-Edge: 20-ELO Rating Telemetry Hub
            </h1>
            <p className="max-w-[70ch] text-sm sm:text-base leading-relaxed text-slate-300">
              Enterprise rating architecture engineered for deterministic Olympiad competition.
              Tracks 20 synchronized ELO signals across 5 General tracks, 5 Expert tracks, 5 Arena
              Averages, Overall All-Rounder, 500-Seed Championship, Contribution Wallet, 5-Tier HQ
              Merit, and Dual-Layer Academy ELO.
            </p>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-300">
              <span className="text-emerald-400">Zero Pay-to-Win Guarantee</span>
              <span aria-hidden="true">·</span>
              <span className="text-cyan-400">Anti-Farm Floor Shield</span>
              <span aria-hidden="true">·</span>
              <span className="text-violet-400">
                Co-Founded by @rayaantasnim &amp; @jaleeshabib
              </span>
            </div>

            {/* Balanced 2x2 Hero Action Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <a
                href="#master-simulator"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-cyan-500 px-4 text-sm font-semibold text-[#090D16] transition-colors hover:bg-cyan-400 whitespace-nowrap"
              >
                <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Launch 20-ELO Simulator</span>
              </a>
              <Link
                href="/core-arenas"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-violet-500/40 bg-violet-500/15 px-4 text-sm font-semibold text-slate-100 transition-colors hover:border-violet-400 hover:bg-violet-500/25 whitespace-nowrap"
              >
                <span>Explore Core 15 Arenas →</span>
              </Link>
              <CopyButton
                text={SITE_META.canonicalBase}
                toastLabel="Copied canonical URL"
                label="Copy Canonical URL"
              />
              <a
                href={SITE_META.sourceRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#090D16]/80 px-4 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-500/50 hover:text-white whitespace-nowrap"
              >
                <span>GitHub Source ↗</span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex items-center">
            <DynamicTelemetryCoreGlobe />
          </div>
        </div>
      </section>

      {/* Section 02: Complete 20-Track Taxonomy Matrix */}
      <section
        id="taxonomy-matrix"
        className="flex flex-col gap-6 rounded-2xl border border-violet-500/20 bg-[#111827]/75 p-6 sm:p-8"
      >
        <SectionHeading
          id="taxonomy-matrix"
          title="02. Complete 20-Track Taxonomy Matrix"
          lead="Every competitor carries 20 independently calibrated ratings: Tracks #01–#05 General (seeded at 200), Tracks #06–#10 Expert (seeded at 0), Tracks #11–#15 Arena Averages (seeded at 100), Track #16 Overall All-Rounder, Track #17 Championship (500 seed), Track #18 Contribution Wallet, Track #19 HQ Merit (100 seed), and Track #20 Dual-Layer Academy ELO."
        />
        <TaxonomyMatrixTable />
      </section>

      {/* Section 03: Interactive Master 20-ELO Composite Simulator */}
      <section
        id="master-simulator"
        className="flex flex-col gap-6 rounded-2xl border border-emerald-500/20 bg-[#111827]/75 p-6 sm:p-8"
      >
        <SectionHeading
          id="master-simulator"
          title="03. Interactive Master 20-ELO Composite Simulator"
          lead="Adjust all 5 General ELOs, 5 Expert ELOs, Championship ELO (35% weight), and Member Academy ELO (50% weight) to compute live Arena Averages, Overall All-Rounder ELO, 1500+ Forge eligibility, and Top 128 World Cup readiness."
        />
        <MasterCompositeSimulator />
      </section>

      {/* Section 04: Dynamic System Expectation Engine */}
      <section
        id="expectation-engine"
        className="flex flex-col gap-6 rounded-2xl border border-amber-500/20 bg-[#111827]/75 p-6 sm:p-8"
      >
        <SectionHeading
          id="expectation-engine"
          title="04. Dynamic System Expectation Engine"
          lead="Rating updates never rely on isolated single-track scores. Subject Arenas (#01–#04) blend Arena ELO, Overall All-Rounder, and Last 6 Form, whereas Mixed Arena (#05) anchors on Overall All-Rounder, Championship ELO, and Last 6 Form."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {DYNAMIC_EXPECTATION_MODELS.map((m) => (
            <div
              key={m.scope}
              className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40"
            >
              <div className="font-mono text-xs tracking-wider text-amber-400">{m.scope}</div>
              <h3 className="font-display text-lg font-semibold text-white">{m.domains}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{m.inputs}</p>
              <FormulaBox
                formula={m.formula}
                copyLabel="Copied Expectation formula"
                accent="amber"
              />
              <p className="text-xs leading-relaxed text-slate-400">{m.rationale}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 05: 6-Portal Directory & Cross-Ecosystem Links */}
      <section
        id="portal-directory"
        className="flex flex-col gap-6 rounded-2xl border border-cyan-500/20 bg-[#111827]/75 p-6 sm:p-8"
      >
        <SectionHeading
          id="portal-directory"
          title="05. 6-Portal Directory & Cross-Ecosystem Links"
          lead="Navigate all 6 extensionless subfolder modules inside Rating-Telemetry or jump directly to sister Olympiad Edge federated portals including Contest-Portal and Arithmo-Version."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ROUTES.filter((r) => r.id !== 'home').map((r) => (
            <Link
              key={r.id}
              href={r.href}
              className="group flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40"
            >
              <div className="font-mono text-xs tracking-wider text-cyan-400">
                SUBFOLDER ROUTE · /{r.path}
              </div>
              <h3 className="font-display text-lg font-semibold text-white group-hover:text-cyan-300 transition-colors">
                {r.label}
              </h3>
              <p className="text-sm leading-relaxed text-slate-300">{r.fullTitle}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 font-mono text-xs text-cyan-400">
                <span>Open Module</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}

          <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-violet-400">
              SISTER FEDERATED PORTALS
            </div>
            <h3 className="font-display text-lg font-semibold text-white">
              Olympiad Edge Ecosystem
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Synchronized across live contest matchmaking and SDK telemetry versioning.
            </p>
            <div className="mt-auto flex flex-wrap gap-3 pt-1">
              {SITE_META.sisterPortals.map((p) => (
                <a
                  key={p.name}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-[#111827] px-3.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-500/50 hover:text-white whitespace-nowrap"
                >
                  <span>{p.name} ↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
