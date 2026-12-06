'use client';

import React, { useMemo, useState } from 'react';
import { Building2, ShieldCheck, Swords } from 'lucide-react';
import { computeGroupAcademyElo, resolveAcademyDivision } from '@/data/telemetry-registry';
import { TelemetrySlider } from '@/components/ui/TelemetrySlider';

export function AcademyClashSimulator() {
  const [academyHandle, setAcademyHandle] = useState<string>('olympiad-edge');
  const [top50Avg, setTop50Avg] = useState<number>(1320);
  const [groupClashBase, setGroupClashBase] = useState<number>(1180);
  const [top3Combined, setTop3Combined] = useState<number>(4760);
  const [clashOutcome, setClashOutcome] = useState<'win' | 'draw' | 'loss'>('win');
  const [memberEarn, setMemberEarn] = useState<number>(600);
  const [membershipActive, setMembershipActive] = useState<boolean>(true);

  const sim = useMemo(() => {
    const clashDelta = clashOutcome === 'win' ? 140 : clashOutcome === 'draw' ? 30 : -95;
    const perMemberShare = Math.round(top3Combined / 3);
    const before = computeGroupAcademyElo({
      top50Avg,
      groupClashElo: groupClashBase,
      top1Elo: perMemberShare,
      top2Elo: perMemberShare,
      top3Elo: top3Combined - perMemberShare * 2,
    });
    const after = computeGroupAcademyElo({
      top50Avg,
      groupClashElo: Math.max(0, groupClashBase + clashDelta),
      top1Elo: perMemberShare,
      top2Elo: perMemberShare,
      top3Elo: top3Combined - perMemberShare * 2,
    });
    const promoted = after.division.min > before.division.min;
    const memberDelta = clashOutcome === 'win' ? 60 : clashOutcome === 'draw' ? 20 : -25;
    const newMember = Math.max(0, memberEarn + memberDelta);

    return {
      clashDelta,
      before,
      after,
      promoted,
      newMember,
      feedAllRounder: membershipActive ? Number((newMember * 0.075).toFixed(2)) : 0,
      feedContribution: Number((newMember * 0.1).toFixed(1)),
      safeSlug:
        academyHandle
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9-]/g, '') || 'olympiad-edge',
    };
  }, [academyHandle, top50Avg, groupClashBase, top3Combined, clashOutcome, memberEarn, membershipActive]);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-slate-50/75 p-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="clash-acad-slug" className="text-xs font-semibold text-[#0F172A]">
              Institutional Academy Tag (Isolated from @username)
            </label>
            <input
              id="clash-acad-slug"
              type="text"
              value={academyHandle}
              onChange={(e) => setAcademyHandle(e.target.value)}
              className="h-10 rounded-lg border border-slate-300 bg-white px-3 font-mono text-xs text-[#0F172A] focus:border-[#4F46E5] focus:outline-none"
            />
          </div>

          <TelemetrySlider
            id="clash-top50"
            label="Avg(Top 50% Roster All-Rounder ELO)"
            value={top50Avg}
            min={500}
            max={2500}
            maxInput={4000}
            step={20}
            valueAccentClass="text-[#0284C7]"
            onChange={setTop50Avg}
          />
          <TelemetrySlider
            id="clash-base"
            label="Pre-Clash Group Clash ELO"
            value={groupClashBase}
            min={0}
            max={2500}
            maxInput={4000}
            step={20}
            valueAccentClass="text-[#4F46E5]"
            onChange={setGroupClashBase}
          />
          <TelemetrySlider
            id="clash-top3"
            label="Top 3 Members Combined All-Rounder Sum"
            value={top3Combined}
            min={1500}
            max={7500}
            maxInput={10000}
            step={50}
            valueAccentClass="text-[#D97706]"
            onChange={setTop3Combined}
          />
          <TelemetrySlider
            id="clash-member"
            label="Member Academy ELO (Personal Layer 2)"
            value={memberEarn}
            min={0}
            max={2000}
            maxInput={3500}
            step={20}
            valueAccentClass="text-[#059669]"
            onChange={setMemberEarn}
          />

          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-[#0F172A]">Inter-Academy Clash Outcome</span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'win' as const, label: 'Clash Win (+140)' },
                { id: 'draw' as const, label: 'Tiebreak (+30)' },
                { id: 'loss' as const, label: 'Clash Loss (-95)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setClashOutcome(opt.id)}
                  className={`min-h-[38px] rounded-lg border px-2.5 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                    clashOutcome === opt.id
                      ? 'border-[#4F46E5] bg-[#4F46E5] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-[#0B1120] p-5 text-white shadow-md">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-cyan-400">
                POST-CLASH GROUP ACADEMY ELO
              </span>
              <Swords className="h-4 w-4 text-indigo-300" aria-hidden="true" />
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-mono text-4xl font-bold text-white tabular-nums">
                {sim.after.groupAcademyElo.toLocaleString()}
              </span>
              <span
                className={`rounded-full border px-3 py-1 font-mono text-xs font-semibold ${
                  sim.clashDelta >= 0
                    ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                    : 'border-rose-400/40 bg-rose-500/15 text-rose-300'
                }`}
              >
                {sim.clashDelta >= 0 ? '+' : ''}
                {sim.clashDelta} Group Clash Delta
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-xs">
              <span className="flex items-center gap-1.5 text-indigo-300">
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {sim.after.division.num} · {sim.after.division.name} ({sim.after.division.capLabel})
                </span>
              </span>
              {sim.promoted && (
                <span className="rounded bg-amber-500/20 px-2 py-0.5 text-amber-300 font-bold">
                  Promoted from {sim.before.division.name}!
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5 rounded-xl border border-sky-200 bg-sky-50/75 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-[#0284C7]">
                  0.075× ALL-ROUNDER FEED (#16)
                </span>
                <button
                  type="button"
                  onClick={() => setMembershipActive((v) => !v)}
                  aria-pressed={membershipActive}
                  className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold cursor-pointer ${
                    membershipActive
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                      : 'border-amber-300 bg-amber-50 text-amber-800'
                  }`}
                >
                  {membershipActive ? 'Active' : 'Frozen'}
                </button>
              </div>
              <div className="font-mono text-2xl font-bold text-[#0F172A] tabular-nums">
                +{sim.feedAllRounder.toFixed(2)}
              </div>
              <span className="text-xs text-[#475569]">
                {membershipActive
                  ? `0.075 × ${sim.newMember} Member Academy ELO (active only)`
                  : 'Bonus freezes immediately upon leaving or removal'}
              </span>
            </div>

            <div className="flex flex-col gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50/75 p-4">
              <span className="font-mono text-[11px] font-bold text-[#059669]">
                10% CONTRIBUTION FEED (#18)
              </span>
              <div className="font-mono text-2xl font-bold text-[#0F172A] tabular-nums">
                +{sim.feedContribution.toFixed(1)}
              </div>
              <span className="text-xs text-[#475569]">0.10 × {sim.newMember} regular member feed</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-xs text-[#475569]">
              <ShieldCheck className="h-4 w-4 text-[#059669] shrink-0" aria-hidden="true" />
              <span>
                Clash telemetry routed strictly to{' '}
                <strong className="font-mono text-[#0284C7]">@solver-{sim.safeSlug}</strong>; personal{' '}
                <strong className="font-mono text-[#4F46E5]">@solver</strong> history remains untouched.
              </span>
            </div>
            <span className="font-mono text-[11px] text-slate-500 whitespace-nowrap">
              {resolveAcademyDivision(sim.after.groupAcademyElo).name}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
