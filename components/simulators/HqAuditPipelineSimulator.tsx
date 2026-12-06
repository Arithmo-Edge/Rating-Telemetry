'use client';

import React, { useMemo, useState } from 'react';
import { CheckCircle2, Crown, Lock, ShieldAlert } from 'lucide-react';
import { TelemetrySlider } from '@/components/ui/TelemetrySlider';

export function HqAuditPipelineSimulator() {
  const [contribElo, setContribElo] = useState<number>(220);
  const [cleanStreak, setCleanStreak] = useState<number>(6);
  const [sovereignApproved, setSovereignApproved] = useState<boolean>(true);
  const [auditsCompleted, setAuditsCompleted] = useState<number>(12);
  const [auditInvalidations, setAuditInvalidations] = useState<number>(0);

  const pipeline = useMemo(() => {
    const contribMet = contribElo >= 200;
    const cleanMet = cleanStreak >= 6;
    const inducted = contribMet && cleanMet && sovereignApproved;
    const hqProjected = inducted ? 100 + auditsCompleted * 18 - auditInvalidations * 25 : 0;
    const clampedHq = Math.max(0, hqProjected);

    const hqRank =
      !inducted
        ? 'General Member (TRK-18 Active · No TRK-19)'
        : clampedHq >= 1000
          ? 'Tier 05 · Prime Sovereign (Top 3 Officers)'
          : clampedHq >= 750
            ? 'Tier 04 · Chief Arbiter'
            : clampedHq >= 500
              ? 'Tier 03 · Round Coordinator'
              : clampedHq >= 300
                ? 'Tier 02 · Problem Architect'
                : 'Tier 01 · Core Sentinel';

    return {
      contribMet,
      cleanMet,
      inducted,
      hqElo: clampedHq,
      hqRank,
    };
  }, [contribElo, cleanStreak, sovereignApproved, auditsCompleted, auditInvalidations]);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-slate-50/75 p-5">
          <TelemetrySlider
            id="hq-pipe-contrib"
            label="Track #18 Contribution ELO (HQ Threshold: +200)"
            value={contribElo}
            min={0}
            max={600}
            maxInput={1500}
            step={5}
            badgeText={contribElo >= 200 ? 'Gate Met' : `${200 - contribElo} short`}
            valueAccentClass="text-[#0284C7]"
            onChange={setContribElo}
          />
          <TelemetrySlider
            id="hq-pipe-clean"
            label="Consecutive Clean Matches (HQ Threshold: 6)"
            value={cleanStreak}
            min={0}
            max={12}
            maxInput={50}
            step={1}
            badgeText={`${cleanStreak} / 6`}
            valueAccentClass={cleanStreak >= 6 ? 'text-[#059669]' : 'text-[#D97706]'}
            onChange={setCleanStreak}
          />

          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">
            <div>
              <div className="text-xs font-bold text-[#0F172A]">Prime Sovereign Approval Gate</div>
              <div className="text-[11px] text-[#475569]">Top 3 Tier 05 Officers sign-off for HQ induction</div>
            </div>
            <button
              type="button"
              onClick={() => setSovereignApproved((s) => !s)}
              className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                sovereignApproved
                  ? 'border-emerald-500 bg-emerald-600 text-white'
                  : 'border-slate-300 bg-slate-100 text-slate-700'
              }`}
            >
              {sovereignApproved ? 'Approved' : 'Pending'}
            </button>
          </div>

          <TelemetrySlider
            id="hq-pipe-audits"
            label="HQ Contributions, Authoring & Blind Test-Solving Actions"
            value={auditsCompleted}
            min={0}
            max={60}
            maxInput={120}
            step={1}
            valueAccentClass="text-[#4F46E5]"
            onChange={setAuditsCompleted}
          />
          <TelemetrySlider
            id="hq-pipe-penalty"
            label="Non-Monotonic System Slashes (Poor Setting / Abuse)"
            value={auditInvalidations}
            min={0}
            max={10}
            maxInput={20}
            step={1}
            valueAccentClass="text-rose-600"
            onChange={setAuditInvalidations}
          />
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-[#0B1120] p-5 text-white shadow-md">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-indigo-300">
                TRACK #19 HQ MERIT STATUS · MUTUAL EXCLUSION
              </span>
              {pipeline.inducted ? (
                <Crown className="h-4 w-4 text-amber-300" aria-hidden="true" />
              ) : (
                <Lock className="h-4 w-4 text-slate-400" aria-hidden="true" />
              )}
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono text-4xl font-bold text-white tabular-nums">
                {pipeline.inducted ? pipeline.hqElo : 'N/A (TRK-18)'}
              </span>
              <span
                className={`rounded-full border px-3 py-1 font-mono text-xs font-semibold ${
                  pipeline.inducted
                    ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                    : 'border-amber-400/40 bg-amber-500/15 text-amber-300'
                }`}
              >
                {pipeline.inducted ? 'HQ Inducted (TRK-19 Only)' : 'General Member Only'}
              </span>
            </div>
            <div className="font-display text-base font-bold text-cyan-300">{pipeline.hqRank}</div>
            <p className="text-xs leading-relaxed text-slate-300">
              {pipeline.inducted
                ? 'Mutual Exclusion active: HQ Staff hold Track #19 only (no Track #18), and all HQ contributions credit TRK-19 directly starting at 100. Non-monotonic: system slashes apply for poor problem-setting or abuse of power.'
                : 'General members hold Track #18 only. Complete +200 Contribution ELO, 6 consecutive clean matches, and Prime Sovereign approval to transition exclusively into Track #19.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
            <div
              className={`flex flex-col gap-1 rounded-xl border p-3.5 ${
                pipeline.contribMet ? 'border-emerald-200 bg-emerald-50/75' : 'border-amber-200 bg-amber-50/75'
              }`}
            >
              <span className="text-[10px] font-bold text-slate-500">GATE 01</span>
              <strong className={pipeline.contribMet ? 'text-[#059669]' : 'text-[#D97706]'}>
                +200 Contrib
              </strong>
              <span className="text-[11px] text-slate-600">{contribElo} / 200</span>
            </div>
            <div
              className={`flex flex-col gap-1 rounded-xl border p-3.5 ${
                pipeline.cleanMet ? 'border-emerald-200 bg-emerald-50/75' : 'border-amber-200 bg-amber-50/75'
              }`}
            >
              <span className="text-[10px] font-bold text-slate-500">GATE 02</span>
              <strong className={pipeline.cleanMet ? 'text-[#059669]' : 'text-[#D97706]'}>
                6 Clean Matches
              </strong>
              <span className="text-[11px] text-slate-600">{cleanStreak} / 6</span>
            </div>
            <div
              className={`flex flex-col gap-1 rounded-xl border p-3.5 ${
                sovereignApproved ? 'border-emerald-200 bg-emerald-50/75' : 'border-amber-200 bg-amber-50/75'
              }`}
            >
              <span className="text-[10px] font-bold text-slate-500">GATE 03</span>
              <strong className={sovereignApproved ? 'text-[#059669]' : 'text-[#D97706]'}>
                Prime Sovereign
              </strong>
              <span className="text-[11px] text-slate-600">{sovereignApproved ? 'Verified' : 'Pending'}</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-4 text-xs text-[#475569]">
            {pipeline.inducted ? (
              <CheckCircle2 className="h-4 w-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <ShieldAlert className="h-4 w-4 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <span>
              <strong className="text-[#0F172A]">Sovereign &amp; Dynamic Governance Guard:</strong>{' '}
              TRK-19 is non-monotonic (system can slash HQ Merit ELO for poor problem-setting or
              abuse of power), while ONLY the Prime Sovereign holds authority to promote, demote,
              or expel HQ members.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
