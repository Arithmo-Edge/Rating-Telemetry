import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  CORE_FIVE_DOMAINS,
  ROUTES,
  SEGMENT_RATING_CAPS,
  SITE_META,
} from '@/data/telemetry-registry';
import { DynamicSubpageMatrixField } from '@/components/three/ThreeViewportWrapper';
import { CoreArenaSimulator } from '@/components/simulators/CoreArenaSimulator';
import { FormulaBox } from '@/components/ui/FormulaBox';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: '02. Core 15 Arena ELOs (5 Arenas × 3 Tiers)',
  description: ROUTES[1].description,
  alternates: {
    canonical: `${SITE_META.canonicalBase}core-arenas/`,
  },
};

export default function CoreArenasPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 sm:px-6 py-8 sm:py-12">
      {/* 1. HERO & TELEMETRY OVERVIEW */}
      <section
        id="core-hero"
        className="flex flex-col gap-7 rounded-2xl border border-cyan-500/20 bg-[#111827]/75 p-6 sm:p-8"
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
              Theory, #02 Algebra, #03 Geometry, #04 Combinatorics &amp; Permutation) alongside
              dedicated #05 Mixed Mathematical Olympiad. Strict No-Mixed policy prevents cross-domain
              rating inflation across specialized tracks.
            </p>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-300">
              <span className="text-cyan-400">General (#01–#05): 200</span>
              <span aria-hidden="true">·</span>
              <span className="text-violet-400">Expert (#06–#10): 0</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-400">Arena Mean (#11–#15): 100</span>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 pt-1">
              <a
                href="#arena-simulator"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-cyan-500 px-4 text-sm font-semibold text-[#090D16] transition-colors hover:bg-cyan-400 whitespace-nowrap"
              >
                Open Arena ELO Simulator
              </a>
              <Link
                href="/"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-white/15 bg-[#090D16]/80 px-4 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-500/50 hover:text-white whitespace-nowrap"
              >
                ← 01. Home
              </Link>
              <Link
                href="/all-rounder"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-violet-500/40 bg-violet-500/15 px-4 text-sm font-semibold text-slate-100 transition-colors hover:border-violet-400 hover:bg-violet-500/25 whitespace-nowrap"
              >
                03. All-Rounder &amp; World Cup →
              </Link>
            </div>
          </div>

          <div className="flex items-center">
            <DynamicSubpageMatrixField
              accent="cyan"
              caption="5 Canonical Arenas × 3 Isolated Tiers = Tracks #01–#15"
            />
          </div>
        </div>

        {/* 5 Canonical Arenas Grid — 5th card spans 2 columns on md+ to eliminate orphan black space */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CORE_FIVE_DOMAINS.map((d, idx) => {
            const isFifth = idx === CORE_FIVE_DOMAINS.length - 1;
            return (
              <div
                key={d.key}
                className={`flex flex-col gap-3 rounded-xl border p-5 transition-colors ${
                  isFifth
                    ? 'md:col-span-2 border-cyan-500/35 bg-gradient-to-r from-[#090D16]/90 via-[#111827]/90 to-amber-500/[0.06] hover:border-amber-400/50'
                    : 'border-white/10 bg-[#090D16]/70 hover:border-cyan-500/40'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
                    <span className="text-cyan-400">ARENA #{d.num}</span>
                    <span aria-hidden="true">·</span>
                    <span>General {d.generalTrackNum}</span>
                    <span aria-hidden="true">·</span>
                    <span>Expert {d.expertTrackNum}</span>
                    <span aria-hidden="true">·</span>
                    <span>Mean {d.arenaTrackNum}</span>
                  </div>
                  {isFifth && (
                    <span className="inline-flex items-center rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-amber-300 whitespace-nowrap">
                      Full IMO &amp; Putnam Championship Simulation
                    </span>
                  )}
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  #{d.num} {d.name}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">{d.topics}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. THE 3-TIER TRACK BREAKDOWN (TRACKS #01 TO #15) */}
      <section
        id="three-tier-breakdown"
        className="flex flex-col gap-6 rounded-2xl border border-violet-500/20 bg-[#111827]/75 p-6 sm:p-8"
      >
        <SectionHeading
          id="three-tier-breakdown"
          title="The 3-Tier Track Breakdown (Tracks #01 to #15)"
          lead="Every arena maintains three strictly separated rating layers so high-speed computation, deductive Olympiad proof writing, and overall domain strength remain transparent and verifiable."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-cyan-400">
              LAYER A · TRACKS #01–#05
            </div>
            <div className="font-mono text-2xl font-bold text-cyan-400">
              General ELO · Starts at 200
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              <strong className="text-white">Measures:</strong> High-speed calculation, estimation,
              and time management.
            </p>
            <p className="text-sm leading-relaxed text-slate-300">
              <strong className="text-white">Rated Triggers:</strong> Weekly General Mode contests,
              Ranked Arena Duels (1–120 mins, 2–10 players), mutual URL Direct Rival Challenges,
              and Shadow Bot Gauntlet matches against bots with ELO ≥ solver&apos;s live Arena ELO.
            </p>
            <p className="text-sm leading-relaxed text-slate-300">
              <strong className="text-white">Settlement Timeline:</strong> Gradual settlement
              between <span className="font-mono text-cyan-400">T+30m</span> and{' '}
              <span className="font-mono text-cyan-400">T+3h</span> post-contest (allowing a 3-hour
              Answer-Key appeal resolution window).
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-violet-400">
              LAYER B · TRACKS #06–#10
            </div>
            <div className="font-mono text-2xl font-bold text-violet-400">
              Expert ELO · Starts at 0
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              <strong className="text-white">Measures:</strong> Pure Olympiad-grade deductive proof
              writing, logical rigor, and peer flaw detection (&quot;Find the Flaw&quot;).
            </p>
            <p className="text-sm leading-relaxed text-slate-300">
              <strong className="text-white">Rated Triggers:</strong> Weekly Expert Mode contests
              (0–7 rubric grading, 2–5 submission decay, and peer hacking bonuses/penalties).
            </p>
            <p className="text-sm leading-relaxed text-slate-300">
              <strong className="text-white">Settlement Timeline:</strong> Final settlement at{' '}
              <span className="font-mono text-violet-400">T+12h</span> (following a 6-hour
              room-based hacking phase + 6-hour server &amp; appeal arbitration).
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-xl border border-emerald-500/30 bg-[#090D16]/70 p-5">
          <div className="font-mono text-xs tracking-wider text-emerald-400">
            LAYER C · TRACKS #11–#15 · DOMAIN ARENA ELO (STARTS AT 100)
          </div>
          <FormulaBox
            formula="Arena ELO = (General ELO + Expert ELO) / 2"
            copyLabel="Copied Arena ELO formula"
            accent="emerald"
          >
            <div className="flex flex-wrap items-center gap-3.5">
              <span className="text-base font-bold">Arena ELO</span>
              <span className="text-base">=</span>
              <span className="inline-flex flex-col items-center text-center leading-tight">
                <span className="border-b border-emerald-400/50 px-2 pb-1 text-sm">
                  General ELO + Expert ELO
                </span>
                <span className="pt-1 text-sm">2</span>
              </span>
            </div>
          </FormulaBox>
          <p className="text-sm leading-relaxed text-slate-300">
            <strong className="text-white">Initial State:</strong> Since{' '}
            <span className="font-mono text-cyan-400">General ELO = 200</span> and{' '}
            <span className="font-mono text-violet-400">Expert ELO = 0</span> at initialization,
            every Domain Arena ELO starts at{' '}
            <span className="font-mono text-emerald-400">(200 + 0) / 2 = 100</span>.
          </p>
        </div>
      </section>

      {/* 3. INTERACTIVE 15-TRACK MATRIX & ARENA ELO SIMULATOR */}
      <section
        id="arena-simulator"
        className="flex flex-col gap-6 rounded-2xl border border-emerald-500/20 bg-[#111827]/75 p-6 sm:p-8"
      >
        <SectionHeading
          id="arena-simulator"
          title="Interactive 15-Track Matrix & Arena ELO Simulator"
          lead="Select any of the 5 Arenas (#01 to #05), enter or slide hypothetical General ELO (default 200) and Expert ELO (default 0), and compute live Domain Arena ELO using (General + Expert) / 2 alongside independent Segment Rating Caps."
        />
        <CoreArenaSimulator />
      </section>

      {/* 4. DYNAMIC SYSTEM EXPECTATION & SEGMENT AUTO-PROMOTION */}
      <section
        id="expectation-and-promotion"
        className="flex flex-col gap-6 rounded-2xl border border-amber-500/20 bg-[#111827]/75 p-6 sm:p-8"
      >
        <SectionHeading
          id="expectation-and-promotion"
          title="Dynamic System Expectation & Segment Auto-Promotion"
          lead="Before every rated match, Arithmo-Edge evaluates a distinct Expectation Function tailored to single-domain vs mixed contests, paired with provisional volatility and automatic segment promotion."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-cyan-400">
              SINGLE-DOMAIN ARENAS (#01 NT, #02 ALGEBRA, #03 GEOMETRY, #04 COMBINATORICS)
            </div>
            <h3 className="font-display text-lg font-semibold text-white">
              Single-Domain Expectation Function
            </h3>
            <FormulaBox
              formula="Expectation = f(Specific Arena ELO, Overall All-Rounder ELO, Last 6 Contests Form)"
              copyLabel="Copied Single-Domain formula"
              accent="cyan"
            />
            <p className="text-sm leading-relaxed text-slate-300">
              Calculated before every single-domain rated contest, duel, or Shadow Bot match across
              #01 Number Theory, #02 Algebra, #03 Geometry, and #04 Combinatorics &amp; Permutation.
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-amber-400">
              MIXED ARENA (#05 MIXED MATHEMATICAL OLYMPIAD)
            </div>
            <h3 className="font-display text-lg font-semibold text-white">
              Mixed Olympiad Expectation Function
            </h3>
            <FormulaBox
              formula="Expectation = f(Overall All-Rounder ELO, Championship ELO, Last 6 Contests Form)"
              copyLabel="Copied Mixed Olympiad formula"
              accent="amber"
            />
            <p className="text-sm leading-relaxed text-slate-300">
              Calculated before every #05 Mixed Mathematical Olympiad simulation, incorporating
              Championship ELO alongside Overall All-Rounder ELO and Last 6 Contests Form.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-amber-400">
              PROVISIONAL CALIBRATION VOLATILITY
            </div>
            <div className="font-mono text-2xl font-bold text-amber-400">
              First 5–6 Contests
            </div>
            <h3 className="font-display text-lg font-semibold text-white">
              Rapid Convergence to True Skill
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              High provisional calibration volatility applies during a solver&apos;s first 5–6
              rated contests to rapidly converge to true skill.
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#090D16]/70 p-5 transition-colors hover:border-cyan-500/40">
            <div className="font-mono text-xs tracking-wider text-cyan-400">
              SEGMENT RATING CAPS (GENERAL MODE &amp; EXPERT MODE INDEPENDENTLY)
            </div>
            <h3 className="font-display text-lg font-semibold text-white">
              Automatic Segment Promotion
            </h3>
            <div className="flex flex-col gap-2 text-sm">
              {SEGMENT_RATING_CAPS.map((s) => (
                <div
                  key={s.name}
                  className="flex items-center justify-between border-b border-white/10 pb-1.5"
                >
                  <strong className="text-slate-100">{s.name}</strong>
                  <span className="font-mono text-cyan-400 tabular-nums">{s.capLabel}</span>
                </div>
              ))}
            </div>
            <p className="pt-1 text-sm leading-relaxed text-slate-300">
              Applies independently to both General Mode and Expert Mode. Exceeding a segment&apos;s
              cap automatically promotes the solver to the next higher segment starting from the
              very next contest.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
