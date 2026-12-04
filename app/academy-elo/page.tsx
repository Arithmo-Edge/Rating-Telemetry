import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ACADEMY_DIVISIONS, ROUTES, SITE_META } from '@/data/telemetry-registry';
import { DynamicSubpageMatrixField } from '@/components/three/ThreeViewportWrapper';
import { AcademyInstitutionalSimulator } from '@/components/simulators/AcademyInstitutionalSimulator';
import { FormulaBox } from '@/components/ui/FormulaBox';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: '05. 20th Academy ELO: Dual-Layer Institutional Architecture (Track #20)',
  description: ROUTES[4].description,
  alternates: {
    canonical: `${SITE_META.canonicalBase}academy-elo/`,
  },
};

export default function AcademyEloPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 sm:px-6 py-8 sm:py-12">
      {/* 1. HERO & DUAL-HANDLE ISOLATION PROTOCOL */}
      <section
        id="academy-hero"
        className="flex flex-col gap-7 rounded-2xl border border-cyan-500/20 bg-[#111827]/75 p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] items-stretch gap-8">
          <div className="flex flex-col justify-center gap-4">
            <div className="font-mono text-xs tracking-wider text-violet-400">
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
                className="inline-flex h-11 items-center justify-center rounded-lg bg-cyan-500 px-4 text-sm font-semibold text-[#090D16] transition-colors hover:bg-cyan-400 whitespace-nowrap"
              >
                Open Institutional Simulator
              </a>
              <Link
                href="/championship-elo"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-white/15 bg-[#090D16]/80 px-4 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-500/50 hover:text-white whitespace-nowrap"
              >
                ← 04. Championship &amp; 500-Seed
              </Link>
              <Link
                href="/merit-elo"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-violet-500/40 bg-violet-500/15 px-4 text-sm font-semibold text-slate-100 transition-colors hover:border-violet-400 hover:bg-violet-500/25 whitespace-nowrap"
              >
                06. Contribution, HQ &amp; Anti-Farm →
              </Link>
            </div>
          </div>

          <div className="flex items-center">
            <DynamicSubpageMatrixField
              accent="violet"
              caption="Dual-Handle Isolation · @username-academyname vs @username"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-cyan-400">
              INSTITUTIONAL ACCOUNT HANDLE
            </div>
            <div className="font-mono text-xl sm:text-2xl font-bold text-cyan-400 break-all">
              @username-academyname
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Dedicated institutional identity bound strictly to Inter-Academy Clashes, academy
              rosters, and internal Academy Contests.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-violet-400">
              PERSONAL INDIVIDUAL ACCOUNT HANDLE
            </div>
            <div className="font-mono text-xl sm:text-2xl font-bold text-violet-400">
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
        className="flex flex-col gap-6 rounded-2xl border border-violet-500/20 bg-[#111827]/75 p-6 sm:p-8"
      >
        <SectionHeading
          id="group-academy-layer"
          title="Layer 1 — Group Academy ELO (Institutional Rating & 3 Divisions)"
          lead="Institutional standing combines upper-half roster depth, live Group Clash outcomes, and top-three anchor strength into a single Group Academy ELO governed by three upper-capped divisions."
        />

        <FormulaBox
          formula="Group Academy ELO = Avg(Top 50% Roster All-Rounder ELO) + Group Clash ELO + Σ (k=1 to 3) [Top 3 Members' All-Rounder ELO]"
          copyText="Group Academy ELO = Avg(Top 50% Roster All-Rounder ELO) + Group Clash ELO + Sum(k=1 to 3)[Top 3 Members' All-Rounder ELO]"
          copyLabel="Copied Group Academy formula"
          accent="violet"
        />

        {/* Symmetrical 3-Column Divisions Grid (lg:grid-cols-3) */}
        <div className="collapse-at-992 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {ACADEMY_DIVISIONS.map((d) => {
            const isRising = d.name === 'Rising Guild';
            const isPremier = d.name === 'Premier League';
            const borderClass = isRising
              ? 'border-cyan-500/35 hover:border-cyan-400/60'
              : isPremier
                ? 'border-violet-500/35 hover:border-violet-400/60'
                : 'border-amber-500/35 hover:border-amber-400/60';
            const accentClass = isRising
              ? 'text-cyan-400'
              : isPremier
                ? 'text-violet-400'
                : 'text-amber-400';

            return (
              <div
                key={d.num}
                className={`flex flex-col gap-3 rounded-xl border bg-[#090D16]/75 p-5 transition-colors ${borderClass}`}
              >
                <div className={`font-mono text-xs tracking-wider ${accentClass}`}>
                  {d.num.toUpperCase()}
                </div>
                <div className={`font-mono text-2xl sm:text-3xl font-bold tabular-nums ${accentClass}`}>
                  {d.capLabel}
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {d.num} · {d.name}
                </h3>
                <p className="text-sm text-slate-300">
                  Group Academy ELO Band:{' '}
                  <span className="font-mono font-semibold text-slate-100">{d.rangeLabel}</span>
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. LAYER 2 — MEMBER ACADEMY ELO (INDIVIDUAL INSTITUTIONAL MERIT) */}
      <section
        id="member-academy-layer"
        className="flex flex-col gap-6 rounded-2xl border border-emerald-500/20 bg-[#111827]/75 p-6 sm:p-8"
      >
        <SectionHeading
          id="member-academy-layer"
          title="Layer 2 — Member Academy ELO (Individual Institutional Merit)"
          lead="Earned through official Inter-Academy Clashes and internal Academy Contests, with automated cross-track telemetry feeds propagating to Track #16 and Track #18."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-cyan-400">
              CROSS-TRACK FEED 01 · TRACK #16
            </div>
            <div className="font-mono text-3xl font-bold text-cyan-400">50% (0.50×)</div>
            <h3 className="font-display text-lg font-semibold text-white">
              Direct Feed to Overall All-Rounder ELO
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Exactly <span className="font-mono text-cyan-400">50% (0.50 × Member Academy ELO)</span>{' '}
              feeds directly into{' '}
              <Link href="/all-rounder" className="text-cyan-400 underline hover:text-cyan-300">
                Track #16 (Overall All-Rounder ELO)
              </Link>
              .
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-emerald-400">
              CROSS-TRACK FEED 02 · TRACK #18
            </div>
            <div className="font-mono text-3xl font-bold text-emerald-400">10% (0.10×)</div>
            <h3 className="font-display text-lg font-semibold text-white">
              Automated Feed to Contribution ELO
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Exactly{' '}
              <span className="font-mono text-emerald-400">10% (0.10 × Member Academy ELO)</span>{' '}
              feeds automatically into{' '}
              <Link href="/merit-elo" className="text-emerald-400 underline hover:text-emerald-300">
                Track #18 (Contribution ELO)
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE GROUP ACADEMY ELO & DIVISION SIMULATOR */}
      <section
        id="institutional-simulator"
        className="flex flex-col gap-6 rounded-2xl border border-amber-500/20 bg-[#111827]/75 p-6 sm:p-8"
      >
        <SectionHeading
          id="institutional-simulator"
          title="Interactive Institutional & Member Academy Telemetry Simulator"
          lead="Test a mock academy roster to compute exact Group Academy ELO and institutional division classification, plus simulate individual Member Academy ELO cross-track feeds."
        />
        <AcademyInstitutionalSimulator />
      </section>
    </div>
  );
}
