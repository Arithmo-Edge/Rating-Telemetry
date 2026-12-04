'use client';

import React, { useMemo, useState } from 'react';
import {
  ACADEMY_PRESETS,
  computeGroupAcademyElo,
} from '@/data/telemetry-registry';

export function AcademyInstitutionalSimulator() {
  const [top50Avg, setTop50Avg] = useState<number>(850);
  const [groupClashElo, setGroupClashElo] = useState<number>(680);
  const [top1Elo, setTop1Elo] = useState<number>(1150);
  const [top2Elo, setTop2Elo] = useState<number>(1040);
  const [top3Elo, setTop3Elo] = useState<number>(960);
  const [memberElo, setMemberElo] = useState<number>(400);
  const [activePreset, setActivePreset] = useState<string>('rising');

  const res = useMemo(
    () =>
      computeGroupAcademyElo({
        top50Avg,
        groupClashElo,
        top1Elo,
        top2Elo,
        top3Elo,
      }),
    [top50Avg, groupClashElo, top1Elo, top2Elo, top3Elo],
  );

  const div = res.division;
  const divAccent =
    div.name === 'Rising Guild'
      ? 'text-cyan-400'
      : div.name === 'Premier League'
        ? 'text-violet-400'
        : 'text-amber-400';

  const applyPreset = (p: (typeof ACADEMY_PRESETS)[number]) => {
    setActivePreset(p.id);
    setTop50Avg(p.top50);
    setGroupClashElo(p.clash);
    setTop1Elo(p.m1);
    setTop2Elo(p.m2);
    setTop3Elo(p.m3);
    setMemberElo(p.member);
  };

  const top3Members = [
    {
      id: 'ac-m1',
      label: "Top 1 Member's All-Rounder ELO",
      val: top1Elo,
      setter: setTop1Elo,
    },
    {
      id: 'ac-m2',
      label: "Top 2 Member's All-Rounder ELO",
      val: top2Elo,
      setter: setTop2Elo,
    },
    {
      id: 'ac-m3',
      label: "Top 3 Member's All-Rounder ELO",
      val: top3Elo,
      setter: setTop3Elo,
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Division Presets */}
      <div className="flex flex-wrap items-center gap-2.5">
        {ACADEMY_PRESETS.map((preset) => {
          const isActive = activePreset === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className={`min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'border-cyan-500 bg-cyan-500/15 text-white'
                  : 'border-white/10 bg-[#111827]/75 text-slate-300 hover:border-cyan-500/40 hover:text-white'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Group Output + Member Quick-Calculator */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <div className="font-mono text-xs tracking-wider text-cyan-400">
            GROUP ACADEMY ELO OUTPUT
          </div>
          <div className="font-mono text-4xl font-bold text-cyan-400 tabular-nums">
            {res.groupAcademyElo.toFixed(1)}
          </div>
          <div className="rounded-lg border border-cyan-500/25 bg-[#090D16]/90 px-3.5 py-2.5 font-mono text-xs text-slate-200 tabular-nums">
            {res.top50Avg} + {res.groupClashElo} + ({top1Elo} + {top2Elo} + {top3Elo}) ={' '}
            {res.groupAcademyElo.toFixed(1)}
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="text-slate-400">Classification:</span>
            <strong className={divAccent}>
              {div.num} · {div.name} ({div.capLabel})
            </strong>
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            {div.nextDivision && div.nextThreshold !== null
              ? `${(div.nextThreshold - res.groupAcademyElo).toFixed(
                  1,
                )} ELO needed to reach ${div.nextDivision} (${div.nextThreshold.toLocaleString()}).`
              : 'Top Unlimited Institutional Division Reached (Division III · Sovereign Citadel, 9,000+).'}
          </p>
        </div>

        <div className="flex flex-col gap-4 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <div className="font-mono text-xs tracking-wider text-cyan-400">
            LAYER 2 · MEMBER ACADEMY ELO QUICK-CALCULATOR
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2 text-sm">
              <label htmlFor="ac-member-num" className="font-semibold text-white">
                Member Academy ELO
              </label>
              <span className="font-mono text-sm font-semibold text-emerald-400 tabular-nums">
                {memberElo}
              </span>
            </div>
            <div className="grid grid-cols-[1fr_104px] items-center gap-3">
              <input
                type="range"
                min={0}
                max={2000}
                step={10}
                value={Math.min(2000, memberElo)}
                onChange={(e) => {
                  setActivePreset('');
                  setMemberElo(Number(e.target.value));
                }}
                aria-label="Member Academy ELO slider"
                className="telemetry-range"
              />
              <input
                id="ac-member-num"
                type="number"
                min={0}
                max={5000}
                step={1}
                value={memberElo}
                onChange={(e) => {
                  setActivePreset('');
                  setMemberElo(Math.max(0, Number(e.target.value || 0)));
                }}
                className="min-h-[40px] w-full rounded-lg border border-white/10 bg-[#090D16] px-3 py-1.5 font-mono text-sm text-white tabular-nums focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="rounded-lg border border-cyan-500/25 bg-[#090D16]/85 p-3">
              <div className="font-mono text-[11px] text-slate-400">TRACK #16 (+50%)</div>
              <div className="mt-1 font-mono text-xl font-bold text-cyan-400 tabular-nums">
                +{(memberElo * 0.5).toFixed(1)}
              </div>
            </div>
            <div className="rounded-lg border border-emerald-500/25 bg-[#090D16]/85 p-3">
              <div className="font-mono text-[11px] text-slate-400">TRACK #18 (+10%)</div>
              <div className="mt-1 font-mono text-xl font-bold text-emerald-400 tabular-nums">
                +{(memberElo * 0.1).toFixed(1)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2-Column Top Row: Top 50% Roster + Group Clash ELO */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <label htmlFor="ac-top50-num" className="text-sm font-semibold text-white">
            Avg of Top 50% Roster All-Rounder ELO
          </label>
          <div className="grid grid-cols-[1fr_104px] items-center gap-3">
            <input
              type="range"
              min={0}
              max={3500}
              step={10}
              value={Math.min(3500, top50Avg)}
              onChange={(e) => {
                setActivePreset('');
                setTop50Avg(Number(e.target.value));
              }}
              aria-label="Avg of Top 50% Roster slider"
              className="telemetry-range"
            />
            <input
              id="ac-top50-num"
              type="number"
              min={0}
              max={10000}
              step={1}
              value={top50Avg}
              onChange={(e) => {
                setActivePreset('');
                setTop50Avg(Math.max(0, Number(e.target.value || 0)));
              }}
              className="min-h-[40px] w-full rounded-lg border border-white/10 bg-[#090D16] px-3 py-1.5 font-mono text-sm text-white tabular-nums focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <label htmlFor="ac-clash-num" className="text-sm font-semibold text-white">
            Group Clash ELO
          </label>
          <div className="grid grid-cols-[1fr_104px] items-center gap-3">
            <input
              type="range"
              min={0}
              max={3500}
              step={10}
              value={Math.min(3500, groupClashElo)}
              onChange={(e) => {
                setActivePreset('');
                setGroupClashElo(Number(e.target.value));
              }}
              aria-label="Group Clash ELO slider"
              className="telemetry-range"
            />
            <input
              id="ac-clash-num"
              type="number"
              min={0}
              max={10000}
              step={1}
              value={groupClashElo}
              onChange={(e) => {
                setActivePreset('');
                setGroupClashElo(Math.max(0, Number(e.target.value || 0)));
              }}
              className="min-h-[40px] w-full rounded-lg border border-white/10 bg-[#090D16] px-3 py-1.5 font-mono text-sm text-white tabular-nums focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Unified 3-Column Row for Top 1, Top 2, and Top 3 Members (Eliminates Orphan 5th Card) */}
      <div className="collapse-at-992 grid grid-cols-1 lg:grid-cols-3 gap-5">
        {top3Members.map((m) => (
          <div
            key={m.id}
            className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40"
          >
            <label htmlFor={`${m.id}-num`} className="text-sm font-semibold text-white">
              {m.label}
            </label>
            <div className="grid grid-cols-[1fr_96px] items-center gap-3">
              <input
                type="range"
                min={0}
                max={3500}
                step={10}
                value={Math.min(3500, m.val)}
                onChange={(e) => {
                  setActivePreset('');
                  m.setter(Number(e.target.value));
                }}
                aria-label={`${m.label} slider`}
                className="telemetry-range"
              />
              <input
                id={`${m.id}-num`}
                type="number"
                min={0}
                max={10000}
                step={1}
                value={m.val}
                onChange={(e) => {
                  setActivePreset('');
                  m.setter(Math.max(0, Number(e.target.value || 0)));
                }}
                className="min-h-[40px] w-full rounded-lg border border-white/10 bg-[#090D16] px-3 py-1.5 font-mono text-sm text-white tabular-nums focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
