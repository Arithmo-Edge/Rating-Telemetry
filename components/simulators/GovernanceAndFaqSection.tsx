'use client';

import React, { useState } from 'react';
import { ChevronDown, Lock, ShieldCheck, UserCheck, Workflow } from 'lucide-react';

type ScenarioId = 'normal' | 'farming' | 'appeal';

const SCENARIOS: Record<
  ScenarioId,
  {
    label: string;
    badge: string;
    badgeClass: string;
    summary: string;
    checks: Array<{ label: string; outcome: string; pass: boolean }>;
  }
> = {
  normal: {
    label: 'Normal Match (Rated)',
    badge: '100% RATED · VERIFIED',
    badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    summary:
      'Solver (1640 ELO) competes in #01 Number Theory against Shadow Bot #07 (1880 ELO) or peers within segment boundary. Every integrity guard passes.',
    checks: [
      { label: 'Bot Floor Check (1880 >= 1640)', outcome: 'Unlocked · 100% Rated', pass: true },
      { label: 'No-Mixed Isolation (#01 NT only)', outcome: 'Isolated to TRK-01 / TRK-06 / TRK-11', pass: true },
      { label: 'Dual-Handle Routing (@username)', outcome: 'Personal account verified', pass: true },
      { label: 'Zero Pay-to-Win Audit', outcome: 'Paid subscription has 0 ELO weight', pass: true },
    ],
  },
  farming: {
    label: 'Farming Attempt Blocked',
    badge: 'LOCKED: UNRATED (ANTI-FARM)',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-800',
    summary:
      'Solver (1640 ELO) attempts to farm lower-band Spark BOT (380 ELO) or enters an unrated Mega segment outside eligibility. Arithmo-Edge hard-locks rating impact to 0.',
    checks: [
      { label: 'Bot Floor Check (380 < 1640)', outcome: 'MANDATORY UNRATED LOCK', pass: false },
      { label: 'No-Mixed Leakage Block', outcome: 'Cross-domain gains blocked', pass: true },
      { label: 'Zero-Impact Ledger Flag', outcome: '0.0 ELO Delta Enforced', pass: true },
      { label: 'Clean Match Streak Preserved', outcome: 'Unrated practice does not boost Forge count', pass: true },
    ],
  },
  appeal: {
    label: 'Appeal Resolution Window',
    badge: 'ARBITRATION WINDOW ACTIVE',
    badgeClass: 'border-indigo-200 bg-indigo-50 text-indigo-800',
    summary:
      'Contest submissions enter delayed settlement (T+30m–3h for General Answer-Key appeals; T+12h for Expert 6h Find-the-Flaw hacking + 6h Prime Sovereign / Chief Arbiter review).',
    checks: [
      { label: 'General Mode Window (T+30m–3h)', outcome: '3-hour Answer-Key appeal window active', pass: true },
      { label: 'Expert Mode Window (T+12h)', outcome: '6h Room Hacking + 6h Arbitration', pass: true },
      { label: 'Gemini Total + 1 Sunday Mega Audit', outcome: 'Invalidated Forge submissions deducted cleanly', pass: true },
      { label: 'Prime Sovereign Final Authority', outcome: 'Top 3 Officers adjudicate bias/negligence appeals', pass: true },
    ],
  },
};

const FAQS = [
  {
    q: 'How are Core Arena ELOs (#11–#15) and Overall All-Rounder ELO (#16) calculated?',
    a: 'Every Domain Arena ELO (Tracks #11–#15) uses Weighted (70/30): Math.round((0.70 × Expert ELO) + (0.30 × General ELO)), initializing at 60 from General Seed 200 and Expert Seed 0 (with a 3–4 contest Provisional Boost and strict anti-smurfing protections). Track #16 Overall All-Rounder ELO uses the RMS composite starting at 240.00: round(240 + sqrt(sum(max(0, Arena_ELO_i - 60)^2 for i in 1..5) / 5) + 0.075 * (Championship_ELO + Active_Member_Academy_ELO), 2).',
  },
  {
    q: 'Are any ratings across TRK-01 to TRK-20 monotonic, or can every track decrease?',
    a: 'NO rating across TRK-01 to TRK-20 is monotonic. Every track is dynamic and can both increase and decrease based on match performance, post-contest Find-the-Flaw hack outcomes (without triggering Blackhole flags on TRK-18), or HQ system slashes (TRK-19).',
  },
  {
    q: 'How does Championship ELO (Track #17) calibrate starting at Seed 0?',
    a: 'Championship ELO has an actual starting seed of 0, while the backend applies a Codeforces-style 500-baseline provisional calibration for the first 6 contests—reverting to standard rating deltas once the user crosses 500+ or completes 6 contests—and feeds 0.075× into Track #16.',
  },
  {
    q: 'How does Dual-Handle Isolation (@username-academyname vs @username) work on Track #20?',
    a: 'Track #20 separates institutional competition (@username-academyname) from personal ranked play (@username). Member Academy ELO is non-monotonic and contributes its 0.075 bonus to Track #16 ONLY while academy membership is active, freezing immediately upon leaving or removal (while non-HQ members also receive 10% into Track #18).',
  },
  {
    q: 'Can any paid Arithmo subscription or wallet credit increase my ELO?',
    a: 'Never. Under the Zero Pay-to-Win Guarantee, Plus, Pro, Singularity, and Pay-As-You-Go tokens can never purchase, boost, or shield ELO. Instead, general members earn non-monotonic Contribution ELO (Track #18) which unlocks free Arithmo Wallet credits at +50, +100, +250, and +500.',
  },
  {
    q: 'How does Mutual Exclusion work between Track #18 (Contribution) and Track #19 (HQ Merit)?',
    a: 'Tracks #18 and #19 are mutually exclusive: regular members ONLY have TRK-18 (where Find-the-Flaw hacks alter contest points live and +/- TRK-18 post-contest without Blackhole flags). HQ staff ONLY have TRK-19 (no TRK-18; HQ contributions credit TRK-19 directly starting at 100). System slashes can reduce TRK-19 for poor problem-setting or abuse of power, while ONLY the Prime Sovereign promotes, demotes, or expels HQ members.',
  },
  {
    q: 'How are contest schedules, Pre-Match Contracts, and settlement clocks structured?',
    a: 'Arithmo-Edge runs Mon–Thu Daily Arena Rounds, Fri Flagship Rounds, Sat Special Windows, and Periodic Sunday Mega Arena Contests protected by a T-30s Pre-Match Contract Lock (and 5-Min Contract). General Mode (#01–#05) settles T+30m–T+3h; Expert Mode (#06–#10) settles T+12h after a 6-hour Find-the-Flaw hacking window plus 6-hour server/HQ arbitration.',
  },
  {
    q: 'How do the 14 Federated Portals, Edge Stack, and Dec 2026 – March 2027 Rollout operate?',
    a: 'The 14 Federated Portals (1 Core + 13 Subsites) run on GitHub Pages + Cloudflare Workers + Firebase with Zero GitHub Actions in Live Flow, a Cloudflare Worker Secret Vault, and a 98% Firestore Read-Shield (GitHub Actions run only offline CI and Zero-PII data lake archival). Dec 16–19, 2026 (V1.0) launches Core Portal (#00), Public Standings (#07), and #05 Mixed General Mode (TRK-05, Seed 200); Dec 20 unlocks Mixed Expert (TRK-10, Seed 0) & Arithmo Forge (#10); Mid-Jan – Mar 2027 unlocks Arenas #01–#04 sequentially.',
  },
];

export function GovernanceAndFaqSection() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>('normal');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const scenario = SCENARIOS[scenarioId];

  return (
    <div className="flex flex-col gap-6">
      {/* Interactive Scenario Toggle + Matrix */}
      <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-slate-50/75 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono text-xs font-bold tracking-wider text-[#0284C7]">
              INTERACTIVE GOVERNANCE SCENARIO MATRIX
            </div>
            <h3 className="mt-0.5 font-display text-lg font-bold text-[#0F172A]">
              Simulate Anti-Farm, Isolation &amp; Appeal Safeguards
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(Object.keys(SCENARIOS) as ScenarioId[]).map((id) => {
              const active = scenarioId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setScenarioId(id)}
                  className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'border-[#0B1120] bg-[#0B1120] text-cyan-300'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-sky-400'
                  }`}
                >
                  {SCENARIOS[id].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs font-bold ${scenario.badgeClass}`}>
              {scenario.badge}
            </span>
            <span className="font-mono text-xs text-slate-500">Real-Time Protocol Verdict</span>
          </div>
          <p className="text-sm leading-relaxed text-[#475569]">{scenario.summary}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {scenario.checks.map((c) => (
              <div
                key={c.label}
                className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-xs ${
                  c.pass ? 'border-emerald-200 bg-emerald-50/50' : 'border-amber-300 bg-amber-50/75'
                }`}
              >
                <span className="font-semibold text-[#0F172A]">{c.label}</span>
                <span className={`font-mono font-bold ${c.pass ? 'text-[#059669]' : 'text-[#D97706]'}`}>
                  {c.outcome}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Core Integrity Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="flex flex-col gap-1.5 rounded-xl border border-slate-200 bg-white p-4">
            <ShieldCheck className="h-5 w-5 text-[#059669]" aria-hidden="true" />
            <div className="font-display text-sm font-bold text-[#0F172A]">Zero Pay-to-Win</div>
            <p className="text-xs leading-relaxed text-[#475569]">
              Zero paid tiers (Plus, Pro, Singularity) or credits can buy or protect any ELO track.
            </p>
          </div>
          <div className="flex flex-col gap-1.5 rounded-xl border border-slate-200 bg-white p-4">
            <Workflow className="h-5 w-5 text-[#0284C7]" aria-hidden="true" />
            <div className="font-display text-sm font-bold text-[#0F172A]">Strict No-Mixed Isolation</div>
            <p className="text-xs leading-relaxed text-[#475569]">
              Arenas #01–#04 stay sealed from cross-domain rating inflation; #05 Mixed stays separate.
            </p>
          </div>
          <div className="flex flex-col gap-1.5 rounded-xl border border-slate-200 bg-white p-4">
            <UserCheck className="h-5 w-5 text-[#4F46E5]" aria-hidden="true" />
            <div className="font-display text-sm font-bold text-[#0F172A]">Dual-Handle Isolation</div>
            <p className="text-xs leading-relaxed text-[#475569]">
              @username-academyname institutional telemetry never overwrites personal @username records.
            </p>
          </div>
          <div className="flex flex-col gap-1.5 rounded-xl border border-slate-200 bg-white p-4">
            <Lock className="h-5 w-5 text-[#D97706]" aria-hidden="true" />
            <div className="font-display text-sm font-bold text-[#0F172A]">Anti-Farm Floor Shield</div>
            <p className="text-xs leading-relaxed text-[#475569]">
              All 12 Shadow Bots (380–3140) lock strictly Unrated whenever Bot ELO &lt; Solver Arena ELO.
            </p>
          </div>
        </div>
      </div>

      {/* Technical FAQ Accordion */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5">
        <div className="font-mono text-xs font-bold tracking-wider text-[#4F46E5]">
          TECHNICAL SPECIFICATION FAQ
        </div>
        <div className="flex flex-col gap-2">
          {FAQS.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/50 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold text-[#0F172A] hover:bg-sky-50/60 cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#0284C7] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-[#475569]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
