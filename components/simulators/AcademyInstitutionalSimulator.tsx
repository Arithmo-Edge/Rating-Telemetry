'use client';

import React, { useMemo, useState } from 'react';
import {
  ACADEMY_PRESETS,
  computeGroupAcademyElo,
} from '@/data/telemetry-registry';
import { TelemetrySlider } from '@/components/ui/TelemetrySlider';
import { CardSparkVisual } from '@/components/ui/TelemetryVisuals';

export function AcademyInstitutionalSimulator() {
  const [top50Avg, setTop50Avg] = useState<number>(850);
  const [groupClashElo, setGroupClashElo] = useState<number>(680);
  const [top1Elo, setTop1Elo] = useState<number>(1150);
  const [top2Elo, setTop2Elo] = useState<number>(1040);
  const [top3Elo, setTop3Elo] = useState<number>(960);
  const [memberElo, setMemberElo] = useState<number>(400);
  const [academyActive, setAcademyActive] = useState<boolean>(true);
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
      ? 'text-[#0284C7]'
      : div.name === 'Premier League'
        ? 'text-[#4F46E5]'
        : 'text-[#D97706]';

  const markerPct = useMemo(() => {
    const val = res.groupAcademyElo;
    if (val <= 5500) return (val / 5500) * 45.8;
    if (val <= 9000) return 45.8 + ((val - 5500) / 3500) * 29.2;
    return Math.min(99, 75 + ((val - 9000) / 3000) * 25);
  }, [res.groupAcademyElo]);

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
              className={`min-h-[38px] max-[480px]:w-full rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'border-[#0284C7] bg-[#0284C7] text-white shadow-xs'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400 hover:bg-sky-50 hover:text-sky-800'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Group Output + Member Quick-Calculator */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-3.5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-sky-300">
          <div className="flex items-center justify-between gap-2">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
              GROUP ACADEMY ELO OUTPUT
            </div>
            <CardSparkVisual variant="layers" accent="cyan" />
          </div>
          <div className="font-mono text-4xl font-bold text-[#0284C7] tabular-nums">
            {res.groupAcademyElo.toFixed(1)}
          </div>
          <div className="rounded-lg border border-sky-200 bg-sky-50/70 px-3.5 py-2.5 font-mono text-xs font-semibold text-sky-950 tabular-nums">
            {res.top50Avg} + {res.groupClashElo} + ({top1Elo} + {top2Elo} + {top3Elo}) ={' '}
            {res.groupAcademyElo.toFixed(1)}
          </div>

          {/* 3-Zone Segmented Division Progress Meter */}
          <div className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div
              data-gsap="progress-bar"
              className="relative flex h-3 w-full overflow-hidden rounded-full bg-slate-200"
            >
              <div className="h-full w-[45.8%] bg-[#0284C7]/45 border-r border-white" />
              <div className="h-full w-[29.2%] bg-[#4F46E5]/45 border-r border-white" />
              <div className="h-full w-[25%] bg-[#D97706]/45" />
              <div
                className="absolute top-0 bottom-0 w-2 -translate-x-1/2 rounded-full bg-[#0F172A] ring-2 ring-white shadow-md transition-all duration-300"
                style={{ left: `${markerPct}%` }}
              />
            </div>
            <div className="grid grid-cols-3 gap-1 font-mono text-[10px] font-semibold">
              <span className="text-[#0284C7]">Div I (≤5,499)</span>
              <span className="text-center text-[#4F46E5]">Div II (≤8,999)</span>
              <span className="text-right text-[#D97706]">Div III (9,000+)</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="text-[#475569]">Classification:</span>
            <strong className={divAccent}>
              {div.num} · {div.name} ({div.capLabel})
            </strong>
          </div>
          <p className="text-sm leading-relaxed text-[#475569]">
            {div.nextDivision && div.nextThreshold !== null
              ? `${(div.nextThreshold - res.groupAcademyElo).toFixed(
                  1,
                )} ELO needed to reach ${div.nextDivision} (${div.nextThreshold.toLocaleString()}).`
              : 'Top Unlimited Institutional Division Reached (Division III · Sovereign Citadel, 9,000+).'}
          </p>
        </div>

        <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-sky-300">
          <div className="flex items-center justify-between gap-2">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
              LAYER 2 · MEMBER ACADEMY ELO QUICK-CALCULATOR
            </div>
            <CardSparkVisual variant="spark" accent="emerald" />
          </div>

          <TelemetrySlider
            id="ac-member-num"
            label="Member Academy ELO"
            value={memberElo}
            min={0}
            max={2000}
            maxInput={5000}
            step={10}
            valueAccentClass="text-[#059669]"
            onChange={(val) => {
              setActivePreset('');
              setMemberElo(val);
            }}
          />

          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] text-[#475569]">
              0.075× bonus applies ONLY while membership is active
            </span>
            <button
              type="button"
              onClick={() => setAcademyActive((v) => !v)}
              aria-pressed={academyActive}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold cursor-pointer ${
                academyActive
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                  : 'border-amber-300 bg-amber-50 text-amber-800'
              }`}
            >
              {academyActive ? 'Membership Active' : 'Left / Removed (Frozen)'}
            </button>
          </div>

          <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-3">
              <div className="font-mono text-[11px] font-semibold text-[#475569]">
                TRACK #16 (0.075× ACTIVE)
              </div>
              <div className="mt-1 font-mono text-xl font-bold text-[#0284C7] tabular-nums">
                {academyActive ? `+${(memberElo * 0.075).toFixed(2)}` : '+0.00 (Frozen)'}
              </div>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3">
              <div className="font-mono text-[11px] font-semibold text-[#475569]">
                TRACK #18 (+10% NON-HQ)
              </div>
              <div className="mt-1 font-mono text-xl font-bold text-[#059669] tabular-nums">
                +{(memberElo * 0.1).toFixed(1)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2-Column Top Row: Top 50% Roster + Group Clash ELO */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-sky-300">
          <TelemetrySlider
            id="ac-top50-num"
            label="Avg of Top 50% Roster All-Rounder ELO"
            value={top50Avg}
            min={0}
            max={3500}
            maxInput={10000}
            step={10}
            valueAccentClass="text-[#0284C7]"
            onChange={(val) => {
              setActivePreset('');
              setTop50Avg(val);
            }}
          />
        </div>

        <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-sky-300">
          <TelemetrySlider
            id="ac-clash-num"
            label="Group Clash ELO"
            value={groupClashElo}
            min={0}
            max={3500}
            maxInput={10000}
            step={10}
            valueAccentClass="text-[#4F46E5]"
            onChange={(val) => {
              setActivePreset('');
              setGroupClashElo(val);
            }}
          />
        </div>
      </div>

      {/* Unified 3-Column Row for Top 1, Top 2, and Top 3 Members */}
      <div className="collapse-at-992 grid grid-cols-1 lg:grid-cols-3 gap-5">
        {top3Members.map((m) => (
          <div
            key={m.id}
            className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-sky-300"
          >
            <TelemetrySlider
              id={`${m.id}-num`}
              label={m.label}
              value={m.val}
              min={0}
              max={3500}
              maxInput={10000}
              step={10}
              valueAccentClass="text-[#0284C7]"
              onChange={(val) => {
                setActivePreset('');
                m.setter(val);
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
