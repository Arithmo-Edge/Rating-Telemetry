import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  CONTRIBUTION_MILESTONES,
  HQ_MERIT_LADDER,
  ROUTES,
  SITE_META,
} from '@/data/telemetry-registry';
import { DynamicSubpageMatrixField } from '@/components/three/ThreeViewportWrapper';
import { AntiFarmTester } from '@/components/simulators/AntiFarmTester';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: '06. Contribution ELO, HQ Merit Ladder & Anti-Farm Shield',
  description: ROUTES[5].description,
  alternates: {
    canonical: `${SITE_META.canonicalBase}merit-elo/`,
  },
};

export default function MeritEloPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 sm:px-6 py-8 sm:py-12">
      {/* 1. HERO & TELEMETRY OVERVIEW */}
      <section
        id="merit-hero"
        className="rounded-2xl border border-emerald-500/20 bg-[#111827]/75 p-6 sm:p-8"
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
                className="inline-flex h-11 items-center justify-center rounded-lg bg-cyan-500 px-4 text-sm font-semibold text-[#090D16] transition-colors hover:bg-cyan-400 whitespace-nowrap"
              >
                Open Anti-Farm Lock Tester
              </a>
              <Link
                href="/academy-elo"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-white/15 bg-[#090D16]/80 px-4 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-500/50 hover:text-white whitespace-nowrap"
              >
                ← 05. 20th Academy ELO
              </Link>
              <Link
                href="/"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-violet-500/40 bg-violet-500/15 px-4 text-sm font-semibold text-slate-100 transition-colors hover:border-violet-400 hover:bg-violet-500/25 whitespace-nowrap"
              >
                01. Home
              </Link>
            </div>
          </div>

          <div className="flex items-center">
            <DynamicSubpageMatrixField
              accent="emerald"
              caption="Tracks #18 & #19 · 5-Tier HQ Ladder · Anti-Farm Shield"
            />
          </div>
        </div>
      </section>

      {/* 2. TRACK #18 · CONTRIBUTION ELO (STARTS AT 0) */}
      <section
        id="contribution-elo"
        className="flex flex-col gap-6 rounded-2xl border border-cyan-500/20 bg-[#111827]/75 p-6 sm:p-8"
      >
        <SectionHeading
          id="contribution-elo"
          title="Track #18 · Contribution ELO (Starts at 0)"
          lead="Measures academic and community contributions by non-HQ solvers across blogging, study guide authoring, problem creation, and academy participation."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-cyan-400">
              ARITHMO SOCIALS (PORTAL #11) · BLOG-TO-LAB
            </div>
            <div className="font-mono text-2xl font-bold text-cyan-400">+5 Contribution ELO</div>
            <h3 className="font-display text-lg font-semibold text-white">
              High-Quality Blog Publishing
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Publishing a high-quality blog on Arithmo Socials (Portal #11) via Blog-to-Lab awards{' '}
              <span className="font-mono text-cyan-400">+5 Contribution ELO</span>.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-violet-400">STUDY RESOURCES</div>
            <div className="font-mono text-2xl font-bold text-violet-400">
              +2 Contribution ELO
            </div>
            <h3 className="font-display text-lg font-semibold text-white">
              Official KaTeX Study Guidebook
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Creating an official KaTeX Study Guidebook awards{' '}
              <span className="font-mono text-violet-400">+2 Contribution ELO</span>.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-emerald-400">
              PORTAL #10 (ARITHMO FORGE)
            </div>
            <div className="font-mono text-2xl font-bold text-emerald-400">Dynamic ELO</div>
            <h3 className="font-display text-lg font-semibold text-white">
              Approved &amp; Audited Problems
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Submitting approved &amp; audited problems to Portal #10 (Arithmo Forge) awards
              dynamic Contribution ELO scaled by problem difficulty. If Gemini invalidates a
              submitted problem during the Sunday Mega{' '}
              <span className="font-mono text-amber-400">Total + 1</span> audit, a minor
              Contribution ELO deduction is applied.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-amber-400">
              INSTITUTIONAL CROSS-FEED
            </div>
            <div className="font-mono text-2xl font-bold text-amber-400">10% (0.10×)</div>
            <h3 className="font-display text-lg font-semibold text-white">
              Member Academy ELO Feed
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Exactly <span className="font-mono text-amber-400">10% (0.10 × Member Academy ELO)</span>{' '}
              automatically feeds into Contribution ELO from{' '}
              <Link href="/academy-elo" className="text-cyan-400 underline hover:text-cyan-300">
                Track #20
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-emerald-400">
              ARITHMO WALLET CREDIT UNLOCKS
            </div>
            <div className="font-mono text-2xl font-bold text-emerald-400">
              +50 · +100 · +250 · +500
            </div>
            <h3 className="font-display text-lg font-semibold text-white">
              Progressive Wallet Credit Milestones
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Free Arithmo Wallet credits unlock progressively at{' '}
              <span className="font-mono text-emerald-400">+50</span>,{' '}
              <span className="font-mono text-emerald-400">+100</span>,{' '}
              <span className="font-mono text-emerald-400">+250</span>, and{' '}
              <span className="font-mono text-emerald-400">+500</span> Contribution ELO milestones.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-cyan-400">
              HEADQUARTERS (HQ) ENTRY THRESHOLD
            </div>
            <div className="font-mono text-2xl font-bold text-cyan-400">+200 + 6 Clean</div>
            <h3 className="font-display text-lg font-semibold text-white">HQ Induction Gate</h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Reaching <span className="font-mono text-cyan-400">+200 Contribution ELO</span> combined
              with <span className="font-mono text-cyan-400">6 consecutive clean matches</span> and{' '}
              <span className="font-mono text-cyan-400">Prime Sovereign approval</span> unlocks
              eligibility to enter Headquarters (HQ).
            </p>
          </div>
        </div>

        <div className="telemetry-table-scroll w-full rounded-xl border border-white/10 bg-[#090D16]/75">
          <table className="telemetry-table w-full min-w-[680px] border-collapse text-left text-sm">
            <thead className="sticky top-16 z-10 border-b border-white/10 bg-[#111827]/95 backdrop-blur-md">
              <tr className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <th className="px-4 py-3.5 whitespace-nowrap">Milestone</th>
                <th className="px-4 py-3.5 text-right whitespace-nowrap">Contribution Threshold</th>
                <th className="px-4 py-3.5 whitespace-nowrap">Reward / Gate</th>
                <th className="px-4 py-3.5">Requirement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {CONTRIBUTION_MILESTONES.map((m) => (
                <tr key={m.tier} className="transition-colors hover:bg-cyan-500/[0.04]">
                  <td className="px-4 py-3.5 font-semibold text-white whitespace-nowrap">
                    {m.tier}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-xs font-semibold text-emerald-400 tabular-nums whitespace-nowrap">
                    {m.delta}
                  </td>
                  <td className="px-4 py-3.5 text-slate-200">{m.label}</td>
                  <td className="px-4 py-3.5 text-slate-300">{m.requirement}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. TRACK #19 · HQ ELO & THE 5-TIER MERIT LADDER */}
      <section
        id="hq-merit-ladder"
        className="flex flex-col gap-6 rounded-2xl border border-violet-500/20 bg-[#111827]/75 p-6 sm:p-8"
      >
        <SectionHeading
          id="hq-merit-ladder"
          title="Track #19 · HQ ELO & The 5-Tier Merit Ladder (Starts at 100 Post-Induction)"
          lead="Strict Separation & Positional Chronology: Upon induction into HQ, a solver's Contribution ELO freezes permanently and a completely isolated HQ ELO starts at 100. Earned through problem authoring, blind test-solving, auditing, and appeal adjudication."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-violet-400">
              FREEZE &amp; ISOLATION PROTOCOL
            </div>
            <div className="font-mono text-3xl font-bold text-violet-400">Starts at 100</div>
            <h3 className="font-display text-lg font-semibold text-white">
              Isolated Post-Induction Track
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Upon HQ induction, Track #18 Contribution ELO freezes permanently and Track #19 HQ ELO
              initializes at <span className="font-mono text-violet-400">100</span>.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-amber-400">
              STRICT POSITIONAL CHRONOLOGY
            </div>
            <div className="font-mono text-3xl font-bold text-amber-400">Zero Backdated ELO</div>
            <h3 className="font-display text-lg font-semibold text-white">No Backdated ELO Rule</h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Zero backdated ELO is ever awarded for prior non-HQ contributions. All HQ progression
              begins strictly post-induction.
            </p>
          </div>
        </div>

        <div className="telemetry-table-scroll w-full rounded-xl border border-white/10 bg-[#090D16]/75">
          <table className="telemetry-table w-full min-w-[680px] border-collapse text-left text-sm">
            <thead className="sticky top-16 z-10 border-b border-white/10 bg-[#111827]/95 backdrop-blur-md">
              <tr className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <th className="px-4 py-3.5 whitespace-nowrap">Tier &amp; Rank</th>
                <th className="px-4 py-3.5 whitespace-nowrap">HQ ELO Threshold</th>
                <th className="px-4 py-3.5 whitespace-nowrap">Unlocked Benefit</th>
                <th className="px-4 py-3.5">Responsibilities &amp; Authority</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {HQ_MERIT_LADDER.map((t) => (
                <tr key={t.tier} className="transition-colors hover:bg-cyan-500/[0.04]">
                  <td className="px-4 py-3.5 font-semibold text-white whitespace-nowrap">
                    {t.tier}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs font-semibold text-cyan-400 whitespace-nowrap">
                    {t.threshold}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs font-semibold text-emerald-400 whitespace-nowrap">
                    {t.perk}
                  </td>
                  <td className="px-4 py-3.5 text-slate-300">{t.authority}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. ANTI-FARMING SHIELD & ZERO-IMPACT PROTECTION */}
      <section
        id="anti-farm-tester"
        className="flex flex-col gap-6 rounded-2xl border border-amber-500/20 bg-[#111827]/75 p-6 sm:p-8"
      >
        <SectionHeading
          id="anti-farm-tester"
          title="Anti-Farming Shield & Zero-Impact Protection"
          lead="Covers the 12 AI Shadow Bots spanning from Spark BOT (380) up to Apex BOT (3140). If Bot ELO < Solver Arena ELO, the match is mandatorily locked as Unrated. The match becomes 100% Rated only when Bot ELO ≥ Solver Arena ELO."
        />
        <AntiFarmTester />
      </section>
    </div>
  );
}
