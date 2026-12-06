'use client';

import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Lock, ShieldCheck, Wallet } from 'lucide-react';
import { TelemetrySlider } from '@/components/ui/TelemetrySlider';

const WALLET_UNLOCK_LEVELS = [50, 100, 250, 500];

export function ContributionWalletEstimator() {
  const [blogsCount, setBlogsCount] = useState(8);
  const [guidebooksCount, setGuidebooksCount] = useState(12);
  const [forgeElo, setForgeElo] = useState(64);
  const [memberAcademyElo, setMemberAcademyElo] = useState(400);
  const [auditDeduction, setAuditDeduction] = useState(0);
  const [cleanMatches, setCleanMatches] = useState(6);

  const summary = useMemo(() => {
    const blogPts = blogsCount * 5;
    const guidePts = guidebooksCount * 2;
    const academyFeed = Number((memberAcademyElo * 0.1).toFixed(1));
    const total = Math.max(0, Number((blogPts + guidePts + forgeElo + academyFeed - auditDeduction).toFixed(1)));
    const hqEloMet = total >= 200;
    const hqCleanMet = cleanMatches >= 6;
    return {
      blogPts,
      guidePts,
      academyFeed,
      total,
      hqEloMet,
      hqCleanMet,
      hqEligible: hqEloMet && hqCleanMet,
    };
  }, [blogsCount, guidebooksCount, forgeElo, memberAcademyElo, auditDeduction, cleanMatches]);

  return (
    <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-slate-50/80 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
            INTERACTIVE TRACK #18 CONTRIBUTION &amp; WALLET ESTIMATOR
          </div>
          <p className="text-xs text-[#475569]">
            General Members Only (Mutually Exclusive with TRK-19) · Non-monotonic +5 Blog, +2
            Guidebook, Dynamic Forge, 10% Active Academy, and +/- Find-the-Flaw post-contest outcomes
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Non-Monotonic · No Blackhole on Failed Hacks</span>
        </span>
      </div>

      {/* Live Output Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex flex-col gap-1.5 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="font-mono text-[11px] font-semibold text-[#0284C7]">
            TRACK #18 TOTAL
          </div>
          <div className="font-mono text-3xl font-bold text-[#0284C7] tabular-nums">
            +{summary.total.toFixed(1)}
          </div>
          <div className="font-mono text-[11px] text-[#475569] tabular-nums">
            +{summary.blogPts} Blogs · +{summary.guidePts} Guides · +{forgeElo} Forge · +
            {summary.academyFeed} Acad
            {auditDeduction > 0 ? ` · -${auditDeduction} Hack/Audit` : ''}
          </div>
        </div>

        <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between font-mono text-[11px] font-semibold text-[#059669]">
            <span>ARITHMO WALLET MILESTONES</span>
            <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {WALLET_UNLOCK_LEVELS.map((lvl) => {
              const unlocked = summary.total >= lvl;
              return (
                <span
                  key={lvl}
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-xs font-semibold tabular-nums ${
                    unlocked
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                      : 'border-slate-200 bg-slate-50 text-slate-500'
                  }`}
                >
                  {unlocked ? (
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <Lock className="h-3 w-3" aria-hidden="true" />
                  )}
                  <span>+{lvl}</span>
                </span>
              );
            })}
          </div>
        </div>

        <div
          className={`flex flex-col gap-1.5 rounded-xl border bg-white p-4 shadow-xs ${
            summary.hqEligible ? 'border-emerald-400' : 'border-amber-300'
          }`}
        >
          <div className="flex items-center justify-between font-mono text-[11px] font-semibold text-[#4F46E5]">
            <span>+200 HQ INDUCTION GATE</span>
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
          <div
            className={`font-mono text-lg font-bold ${
              summary.hqEligible ? 'text-[#059669]' : 'text-[#D97706]'
            }`}
          >
            {summary.hqEligible
              ? 'Eligible (Transitions to TRK-19)'
              : !summary.hqEloMet
                ? `${(200 - summary.total).toFixed(1)} ELO to +200`
                : `${6 - cleanMatches} Clean Matches Needed`}
          </div>
          <div className="font-mono text-[11px] text-[#475569]">
            Clean Streak: {cleanMatches}/6 · HQ staff hold TRK-19 only (mutually exclusive)
          </div>
        </div>
      </div>

      {/* Interactive Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <TelemetrySlider
            id="cw-blogs"
            label="Blog-to-Lab Articles (+5 each)"
            value={blogsCount}
            min={0}
            max={40}
            maxInput={200}
            step={1}
            badgeText={`+${summary.blogPts} ELO`}
            valueAccentClass="text-[#0284C7]"
            onChange={setBlogsCount}
          />
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <TelemetrySlider
            id="cw-guides"
            label="KaTeX Study Guidebooks (+2 each)"
            value={guidebooksCount}
            min={0}
            max={60}
            maxInput={200}
            step={1}
            badgeText={`+${summary.guidePts} ELO`}
            valueAccentClass="text-[#4F46E5]"
            onChange={setGuidebooksCount}
          />
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <TelemetrySlider
            id="cw-forge"
            label="Approved Forge & Valid Hack ELO"
            value={forgeElo}
            min={0}
            max={300}
            maxInput={1000}
            step={4}
            badgeText={`+${forgeElo} ELO`}
            valueAccentClass="text-[#059669]"
            onChange={setForgeElo}
          />
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <TelemetrySlider
            id="cw-academy"
            label="Active Member Academy ELO (10% Feed)"
            value={memberAcademyElo}
            min={0}
            max={2000}
            maxInput={5000}
            step={10}
            badgeText={`+${summary.academyFeed}`}
            valueAccentClass="text-[#D97706]"
            onChange={setMemberAcademyElo}
          />
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <TelemetrySlider
            id="cw-audit"
            label="Failed 'Find the Flaw' Hacks & Audit Loss"
            value={auditDeduction}
            min={0}
            max={50}
            maxInput={200}
            step={2}
            badgeText={`-${auditDeduction} ELO`}
            valueAccentClass="text-rose-600"
            onChange={setAuditDeduction}
          />
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <TelemetrySlider
            id="cw-clean"
            label="Consecutive Clean Matches (6 Gate)"
            value={cleanMatches}
            min={0}
            max={12}
            maxInput={100}
            step={1}
            badgeText={`${cleanMatches} / 6`}
            valueAccentClass={cleanMatches >= 6 ? 'text-[#059669]' : 'text-[#D97706]'}
            onChange={setCleanMatches}
          />
        </div>
      </div>
    </div>
  );
}
