'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, GitBranch, Layers, ShieldCheck, Trophy } from 'lucide-react';

interface FlowNode {
  id: string;
  tier: 'Layer 1 · Core & Institutional' | 'Layer 2 · Macro Aggregators' | 'Layer 3 · Pinnacle Gates & HQ';
  code: string;
  title: string;
  weight: string;
  settlement: string;
  color: 'cyan' | 'amber' | 'violet' | 'emerald';
  upstream: string[];
  downstream: string[];
  description: string;
  href: string;
}

const FLOW_NODES: FlowNode[] = [
  {
    id: 'core-arenas',
    tier: 'Layer 1 · Core & Institutional',
    code: 'TRK-01 → TRK-15',
    title: '5 Core Domain Arenas',
    weight: 'round(0.70 Exp + 0.30 Gen) · Weighted (70/30)',
    settlement: '#05 Dec 16/20 · #01–#04 Mid-Jan–Mar',
    color: 'cyan',
    upstream: [],
    downstream: ['all-rounder'],
    description:
      'Mixed Olympiad (#05) launches V1.0 General Mode Dec 16–19 (TRK-05, Seed 200) and Expert Mode Dec 20 (TRK-10, Seed 0); Arenas #01–#04 unlock sequentially Mid-Jan – Mar 2027. Non-monotonic with 3–4 contest provisional boost and anti-smurfing protections into Weighted (70/30) Arena ELO (Seed 60).',
    href: '/core-arenas',
  },
  {
    id: 'championship',
    tier: 'Layer 1 · Core & Institutional',
    code: 'TRK-17',
    title: 'Championship ELO (Seed 0)',
    weight: '0.075× Feed',
    settlement: 'Sat Special & Periodic Sun Mega · 6-Contest Calib',
    color: 'amber',
    upstream: [],
    downstream: ['all-rounder'],
    description:
      'Throughout December 2026—including the Dec 21–22 BdMO Special Warm-Up Championship—only Mixed (#05) and custom seasonal contests operate. Actual starting seed is 0, while backend applies a 500-baseline provisional calibration for the first 6 contests before feeding 0.075× into Track #16.',
    href: '/championship-elo',
  },
  {
    id: 'academy',
    tier: 'Layer 1 · Core & Institutional',
    code: 'TRK-20',
    title: 'Member & Group Academy ELO',
    weight: '0.075× (#16 Active) & 0.10× (#18)',
    settlement: 'Dual-Handle Isolated · Active Bonus Only',
    color: 'violet',
    upstream: [],
    downstream: ['all-rounder', 'contribution'],
    description:
      'Non-monotonic Dual-Layer institutional architecture (@username-academyname vs @username). Member Academy ELO feeds 0.075× into Track #16 ONLY while academy membership is active (freezing immediately upon leaving or removal) and 0.10× into Track #18 for non-HQ members.',
    href: '/academy-elo',
  },
  {
    id: 'all-rounder',
    tier: 'Layer 2 · Macro Aggregators',
    code: 'TRK-16',
    title: 'Overall All-Rounder ELO',
    weight: '240 + RMS(Arenas−60) + 0.075×(Champ+Active Acad)',
    settlement: 'Seed 240.00 · Real-Time RMS Composite',
    color: 'cyan',
    upstream: ['core-arenas', 'championship', 'academy'],
    downstream: ['forge-gate', 'world-cup'],
    description:
      'Non-monotonic global unified solver index: round(240 + sqrt(sum(max(0, Arena_ELO_i - 60)^2)/5) + 0.075 * (Championship_ELO + Active_Member_Academy_ELO), 2). Governs global standings & Top 128 World Cup qualification.',
    href: '/all-rounder',
  },
  {
    id: 'contribution',
    tier: 'Layer 2 · Macro Aggregators',
    code: 'TRK-18',
    title: 'Contribution ELO Wallet',
    weight: '+5 Blog · +2 Guide · +/- Hacks · 10% Acad',
    settlement: 'General Members Only (Excl. TRK-19)',
    color: 'emerald',
    upstream: ['academy'],
    downstream: ['hq-ladder'],
    description:
      'Non-monotonic General-members-only track (mutually exclusive with TRK-19): awards +5 Blog-to-Lab, +2 KaTeX Guidebooks, Forge, and 10% Active Academy; Find-the-Flaw hacks alter contest points live and +/- TRK-18 post-contest without triggering Blackhole flags.',
    href: '/merit-elo#contribution-elo',
  },
  {
    id: 'forge-gate',
    tier: 'Layer 3 · Pinnacle Gates & HQ',
    code: 'PORTAL #10',
    title: 'Arithmo Forge Gate',
    weight: '1500+ ELO + 6 Clean Matches',
    settlement: 'Launches Dec 20 · 5-Pillar Authoring',
    color: 'emerald',
    upstream: ['all-rounder'],
    downstream: ['contribution'],
    description:
      'Launches Dec 20, 2026 alongside Expert Mode (TRK-10) ahead of major contests: unlocks 5-pillar original Olympiad problem authoring on Portal #10 once a solver holds 1500+ Track #16 All-Rounder ELO and 6 consecutive clean matches.',
    href: '/all-rounder#world-cup-milestones',
  },
  {
    id: 'world-cup',
    tier: 'Layer 3 · Pinnacle Gates & HQ',
    code: 'WORLD CUP',
    title: 'Top 128 Annual World Cup',
    weight: 'Top 128 Cut · Direct #16 Feed',
    settlement: 'Year-End Championship Bracket',
    color: 'amber',
    upstream: ['all-rounder'],
    downstream: [],
    description:
      'Top 128 solvers on the year-end Track #16 leaderboard qualify directly, and every World Cup round feeds back into Track #16.',
    href: '/all-rounder',
  },
  {
    id: 'hq-ladder',
    tier: 'Layer 3 · Pinnacle Gates & HQ',
    code: 'TRK-19',
    title: 'HQ Merit Ladder (100+–1000+)',
    weight: 'HQ Staff Only · Mutually Exclusive w/ TRK-18',
    settlement: 'Starts at 100 · System Slash / Prime Sovereign',
    color: 'violet',
    upstream: ['contribution'],
    downstream: [],
    description:
      'Non-monotonic headquarters track for HQ staff only (no TRK-18; HQ contributions credit TRK-19 directly). System can slash TRK-19 for poor problem-setting or abuse of power, while ONLY the Prime Sovereign promotes, demotes, or expels HQ members.',
    href: '/merit-elo#hq-merit-ladder',
  },
];

const COLOR_STYLES = {
  cyan: {
    ring: 'border-[#06B6D4] bg-sky-50/90 shadow-md',
    text: 'text-[#0284C7]',
    badge: 'bg-cyan-500/15 text-cyan-800 border-cyan-300',
  },
  amber: {
    ring: 'border-[#D97706] bg-amber-50/90 shadow-md',
    text: 'text-[#B45309]',
    badge: 'bg-amber-500/15 text-amber-800 border-amber-300',
  },
  violet: {
    ring: 'border-[#4F46E5] bg-indigo-50/90 shadow-md',
    text: 'text-[#4F46E5]',
    badge: 'bg-indigo-500/15 text-indigo-800 border-indigo-300',
  },
  emerald: {
    ring: 'border-[#059669] bg-emerald-50/90 shadow-md',
    text: 'text-[#059669]',
    badge: 'bg-emerald-500/15 text-emerald-800 border-emerald-300',
  },
};

export function TelemetryFlowMap() {
  const [selectedId, setSelectedId] = useState<string>('all-rounder');
  const activeNode = FLOW_NODES.find((n) => n.id === selectedId) || FLOW_NODES[3];

  const tiers: FlowNode['tier'][] = [
    'Layer 1 · Core & Institutional',
    'Layer 2 · Macro Aggregators',
    'Layer 3 · Pinnacle Gates & HQ',
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
        <div className="flex items-center gap-2 font-mono text-xs text-[#0F172A]">
          <GitBranch className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
          <span>Click any telemetry node to trace upstream inputs and downstream feeds</span>
        </div>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-semibold">
          <span className="text-[#0284C7]">● Selected Node</span>
          <span className="text-[#D97706]">● Upstream Input</span>
          <span className="text-[#4F46E5]">● Downstream Feed</span>
        </div>
      </div>

      {/* 3-Tier Interactive Flow Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {tiers.map((tierName) => {
          const tierNodes = FLOW_NODES.filter((n) => n.tier === tierName);
          return (
            <div
              key={tierName}
              className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F172A]">
                  {tierName}
                </span>
                <Layers className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              </div>

              <div className="flex flex-col gap-3">
                {tierNodes.map((node) => {
                  const isSelected = node.id === activeNode.id;
                  const isUpstream = activeNode.upstream.includes(node.id);
                  const isDownstream = activeNode.downstream.includes(node.id);
                  const style = COLOR_STYLES[node.color];

                  let containerState = 'border-slate-200 bg-white hover:border-sky-300';
                  let relationLabel: string | null = null;
                  let relationStyle = '';

                  if (isSelected) {
                    containerState = `${style.ring} ring-2 ring-cyan-500/30`;
                    relationLabel = 'SELECTED';
                    relationStyle = 'bg-[#0B1120] text-cyan-300';
                  } else if (isUpstream) {
                    containerState = 'border-amber-400 bg-amber-50/75 shadow-sm';
                    relationLabel = 'UPSTREAM INPUT';
                    relationStyle = 'bg-amber-100 text-amber-800';
                  } else if (isDownstream) {
                    containerState = 'border-indigo-400 bg-indigo-50/75 shadow-sm';
                    relationLabel = 'DOWNSTREAM FEED';
                    relationStyle = 'bg-indigo-100 text-indigo-800';
                  }

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedId(node.id)}
                      className={`flex flex-col gap-1.5 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${containerState}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className={`font-mono text-[11px] font-bold ${style.text}`}>
                          {node.code}
                        </span>
                        {relationLabel && (
                          <span className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${relationStyle}`}>
                            {relationLabel}
                          </span>
                        )}
                      </div>
                      <div className="font-display text-sm font-bold text-[#0F172A]">
                        {node.title}
                      </div>
                      <div className="font-mono text-[11px] text-slate-600">{node.weight}</div>
                      <div className="font-mono text-[10px] text-slate-500">{node.settlement}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Node Inspection Panel */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-800 bg-[#0B1120] p-5 text-white shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
          <div>
            <div className="font-mono text-xs font-semibold text-cyan-400">
              {activeNode.code} · {activeNode.tier.toUpperCase()}
            </div>
            <h3 className="mt-0.5 font-display text-xl font-bold text-white">
              {activeNode.title}
            </h3>
          </div>
          <Link
            href={activeNode.href}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#06B6D4] px-4 text-xs font-semibold text-[#0B1120] transition-colors hover:bg-cyan-300 whitespace-nowrap"
          >
            <span>Open Route Spec</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <p className="text-sm leading-relaxed text-slate-300">{activeNode.description}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
          <div className="rounded-lg border border-white/10 bg-white/5 p-3">
            <div className="text-[10px] uppercase text-slate-400">Cross-Track Weight</div>
            <div className="mt-1 font-bold text-cyan-300">{activeNode.weight}</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-3">
            <div className="text-[10px] uppercase text-slate-400">Settlement Timeline</div>
            <div className="mt-1 font-bold text-amber-300">{activeNode.settlement}</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-3">
            <div className="text-[10px] uppercase text-slate-400">Upstream / Downstream Links</div>
            <div className="mt-1 flex items-center gap-1.5 font-bold text-emerald-300">
              {activeNode.id === 'world-cup' ? (
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>
                {activeNode.upstream.length} In · {activeNode.downstream.length} Out
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
