'use client';

import React, { useMemo, useState } from 'react';
import {
  CHAMPIONSHIP_TRAJECTORY_PROFILES,
} from '@/data/telemetry-registry';
import type { ChampionshipTrajectoryProfile } from '@/types/telemetry';
import { CardSparkVisual } from '@/components/ui/TelemetryVisuals';

export function ChampionshipCalibrationChart() {
  const [profileId, setProfileId] = useState<ChampionshipTrajectoryProfile['id']>('consistent');
  const [selectedStep, setSelectedStep] = useState<number>(6);

  const activeProfile = useMemo(
    () =>
      CHAMPIONSHIP_TRAJECTORY_PROFILES.find((p) => p.id === profileId) ||
      CHAMPIONSHIP_TRAJECTORY_PROFILES[0],
    [profileId],
  );

  const points = activeProfile.points;
  const selectedPt =
    points.find((p) => p.step === selectedStep) || points[points.length - 1];

  const maxDataVal = Math.max(640, ...points.map((p) => p.displayElo + 80));
  const w = 800;
  const h = 288;
  const padL = 62;
  const padR = 40;
  const padT = 36;
  const padB = 46;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const xAt = (i: number) => padL + (i / (points.length - 1)) * plotW;
  const yAt = (val: number) => padT + plotH - (val / maxDataVal) * plotH;

  const linePath = points
    .map(
      (pt, i) =>
        `${i === 0 ? 'M' : 'L'} ${xAt(i).toFixed(1)} ${yAt(pt.displayElo).toFixed(1)}`,
    )
    .join(' ');

  const areaPath = `${linePath} L ${xAt(points.length - 1).toFixed(1)} ${yAt(0).toFixed(
    1,
  )} L ${xAt(0).toFixed(1)} ${yAt(0).toFixed(1)} Z`;

  const ySeed = yAt(500);
  const yGrid = [0, 150, 300, 450, 600, ...(maxDataVal > 700 ? [750] : [])];
  const selectedIdx = points.findIndex((p) => p.step === selectedPt.step);
  const selectedX = xAt(Math.max(0, selectedIdx));

  return (
    <div className="flex flex-col gap-6">
      {/* Trajectory Profile Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          {CHAMPIONSHIP_TRAJECTORY_PROFILES.map((profile) => {
            const isActive = profile.id === profileId;
            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => setProfileId(profile.id)}
                className={`min-h-[38px] max-[480px]:w-full rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'border-[#0284C7] bg-[#0284C7] text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-sky-400 hover:text-sky-800'
                }`}
              >
                {profile.label}
              </button>
            );
          })}
        </div>
        <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-mono text-[11px] font-semibold text-indigo-700 whitespace-nowrap">
          {activeProfile.badge}
        </span>
      </div>

      {/* Main Chart Card */}
      <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
              CANONICAL RAMP-UP CURVE VISUALIZATION
            </div>
            <h3 className="mt-1 font-display text-lg font-bold text-[#0F172A]">
              {activeProfile.label} 6-Contest Calibration Window
            </h3>
          </div>
          <div className="telemetry-filter-row flex flex-wrap items-center gap-2">
            {points.map((pt) => {
              const active = pt.step === selectedStep;
              return (
                <button
                  key={pt.step}
                  type="button"
                  onClick={() => setSelectedStep(pt.step)}
                  className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-[#4F46E5] bg-[#4F46E5] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400 hover:text-sky-800'
                  }`}
                >
                  {pt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="w-full overflow-hidden rounded-xl border border-slate-100 bg-slate-50/70 p-2 sm:p-3">
          <svg
            viewBox={`0 0 ${w} ${h}`}
            className="block h-auto w-full"
            role="img"
            aria-label={`${activeProfile.label} 500-Seed Championship Calibration Curve`}
          >
            <defs>
              <linearGradient id="champCurveFillLight" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0284C7" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#0284C7" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {yGrid.map((tick) => {
              const y = yAt(tick);
              return (
                <g key={tick}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={w - padR}
                    y2={y}
                    stroke="#E2E8F0"
                    strokeWidth="1"
                  />
                  <text
                    x={padL - 10}
                    y={y + 4}
                    textAnchor="end"
                    fill="#64748B"
                    fontFamily="var(--font-mono), JetBrains Mono, monospace"
                    fontSize="11"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {/* Interactive Crosshair Guideline */}
            <line
              x1={selectedX}
              y1={padT}
              x2={selectedX}
              y2={yAt(0)}
              stroke="#0284C7"
              strokeOpacity="0.35"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />

            {/* Dashed 500 Backend Seed Line & Clean Far-Left Label (Zero overlap with Contest #5 510) */}
            <line
              x1={padL}
              y1={ySeed}
              x2={w - padR}
              y2={ySeed}
              stroke="#4F46E5"
              strokeWidth="1.75"
              strokeDasharray="6 4"
            />
            <rect
              x={padL + 6}
              y={ySeed - 24}
              width="206"
              height="19"
              rx="4"
              fill="#EEF2FF"
              stroke="#C7D2FE"
              strokeWidth="1"
            />
            <text
              x={padL + 13}
              y={ySeed - 11}
              textAnchor="start"
              fill="#4338CA"
              fontFamily="var(--font-mono), JetBrains Mono, monospace"
              fontSize="10.5"
              fontWeight="700"
            >
              500-Baseline (First 6 Contests)
            </text>

            <path d={areaPath} fill="url(#champCurveFillLight)" />
            <path
              d={linePath}
              fill="none"
              stroke="#0284C7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {points.map((pt, i) => {
              const cx = xAt(i);
              const cy = yAt(pt.displayElo);
              const active = pt.step === selectedStep;
              // Place value label cleanly BELOW dot whenever point sits close to the y=500 dashed line
              const nearSeedLine = pt.displayElo >= 465 && pt.displayElo <= 545;
              const labelY = nearSeedLine ? cy + 20 : cy - 13;

              return (
                <g
                  key={pt.step}
                  onClick={() => setSelectedStep(pt.step)}
                  onMouseEnter={() => setSelectedStep(pt.step)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={cx}
                    cy={cy}
                    r={active ? 7 : 5}
                    fill={active ? '#D97706' : '#0284C7'}
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                  />
                  <text
                    x={cx}
                    y={labelY}
                    textAnchor="middle"
                    fill={active ? '#B45309' : '#0F172A'}
                    fontFamily="var(--font-mono), JetBrains Mono, monospace"
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    {pt.displayElo}
                  </text>
                  <text
                    x={cx}
                    y={h - 14}
                    textAnchor="middle"
                    fill={active ? '#0284C7' : '#64748B'}
                    fontFamily="var(--font-mono), JetBrains Mono, monospace"
                    fontSize="10.5"
                    fontWeight={active ? '700' : '500'}
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-slate-200 pt-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
                {selectedPt.label.toUpperCase()} · {selectedPt.phase.toUpperCase()}
              </div>
              <CardSparkVisual variant="spark" accent="cyan" />
            </div>
            <div className="font-mono text-4xl font-bold text-[#0284C7] tabular-nums">
              {selectedPt.displayElo}
            </div>
            <p className="text-sm leading-relaxed text-[#475569]">{selectedPt.note}</p>
          </div>
          <div className="flex flex-col justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[#475569]">Calibration Rule:</span>
              <strong className="text-[#4F46E5]">Seed 0 · 500-Baseline (First 6 Contests / &lt;500)</strong>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[#475569]">Track #16 Cross-Feed (0.075 × ELO):</span>
              <strong className="text-[#D97706] tabular-nums">
                +{(selectedPt.displayElo * 0.075).toFixed(2)} All-Rounder ELO
              </strong>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[#475569]">Calibration Phase:</span>
              <strong className="text-[#059669]">{selectedPt.phase}</strong>
            </div>
          </div>
        </div>

        <p className="border-t border-slate-200 pt-3 font-mono text-xs leading-relaxed text-[#475569]">
          {activeProfile.summary}
        </p>
      </div>

      {/* Full Calibration Breakdown Table with Visual Progress Bars & Mobile Vertical Cards */}
      <div className="w-full md:overflow-x-auto lg:overflow-visible md:rounded-xl md:border md:border-slate-200 md:bg-white md:shadow-sm">
        <table className="telemetry-table block md:table w-full md:min-w-[740px] lg:min-w-full border-separate border-spacing-0 text-left text-sm">
          <thead className="hidden md:table-header-group lg:sticky lg:top-16 z-20 bg-slate-900 text-white">
            <tr className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-100">
              <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 whitespace-nowrap rounded-tl-xl">
                Stage
              </th>
              <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 text-right whitespace-nowrap">
                Frontend Display ELO
              </th>
              <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 text-right whitespace-nowrap">
                Backend Seed
              </th>
              <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 text-right whitespace-nowrap">
                0.075 × All-Rounder Feed
              </th>
              <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 min-w-[160px] whitespace-nowrap">
                500-Seed Convergence
              </th>
              <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 whitespace-nowrap rounded-tr-xl">
                Calibration Status
              </th>
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {points.map((pt) => {
              const isSelected = pt.step === selectedStep;
              const pct = Math.min(100, Math.round((pt.displayElo / 500) * 100));
              const isComplete = pt.step === 6;
              const statusBadgeClass = isComplete
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                : pt.step === 0
                  ? 'border-slate-200 bg-slate-100 text-slate-700'
                  : 'border-sky-200 bg-sky-50 text-sky-700';

              return (
                <tr
                  key={pt.step}
                  onClick={() => setSelectedStep(pt.step)}
                  className={`block md:table-row cursor-pointer rounded-xl border p-4 mb-3.5 shadow-sm transition-colors md:rounded-none md:border-0 md:p-0 md:mb-0 md:shadow-none ${
                    isSelected
                      ? 'border-sky-300 bg-sky-50'
                      : 'border-slate-200/90 bg-white hover:bg-slate-50'
                  }`}
                >
                  {/* Mobile Vertical Card (<768px) */}
                  <td colSpan={6} className="block md:hidden border-0 p-0">
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <strong className="font-display text-base font-bold text-[#0F172A]">
                          {pt.label}
                        </strong>
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${statusBadgeClass}`}
                        >
                          {pt.phase}
                        </span>
                      </div>

                      <div className="flex flex-col gap-2 rounded-lg border border-slate-200/80 bg-slate-50 p-3 font-mono text-xs tabular-nums">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-500">Frontend Display ELO</span>
                          <strong className="text-[#0284C7]">{pt.displayElo}</strong>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-500">Backend Seed</span>
                          <strong className="text-[#4F46E5]">{pt.backendSeed}</strong>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-500">0.075 × All-Rounder Feed</span>
                          <strong className="text-[#D97706]">+{(pt.displayElo * 0.075).toFixed(2)}</strong>
                        </div>
                        <div className="flex items-center justify-between gap-3 pt-1 border-t border-slate-200">
                          <span className="text-slate-500 shrink-0">500-Seed Convergence</span>
                          <div className="flex flex-1 items-center gap-2">
                            <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
                              <div
                                data-gsap="progress-bar"
                                className={`h-full rounded-full ${
                                  pct >= 100 ? 'bg-[#059669]' : 'bg-[#0284C7]'
                                }`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span className="font-bold text-[#0F172A]">{pct}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Desktop Cells (>=768px) */}
                  <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 font-semibold text-[#0F172A] whitespace-nowrap">
                    {pt.label}
                  </td>
                  <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 text-right font-mono text-xs font-bold text-[#0284C7] tabular-nums whitespace-nowrap">
                    {pt.displayElo}
                  </td>
                  <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 text-right font-mono text-xs font-semibold text-[#4F46E5] tabular-nums whitespace-nowrap">
                    {pt.backendSeed}
                  </td>
                  <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 text-right font-mono text-xs font-semibold text-[#D97706] tabular-nums whitespace-nowrap">
                    +{(pt.displayElo * 0.075).toFixed(2)}
                  </td>
                  <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
                        <div
                          data-gsap="progress-bar"
                          className={`h-full rounded-full ${
                            pct >= 100 ? 'bg-[#059669]' : 'bg-[#0284C7]'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="font-mono text-[11px] text-[#475569] tabular-nums w-9 text-right">
                        {pct}%
                      </span>
                    </div>
                  </td>
                  <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${statusBadgeClass}`}
                    >
                      {pt.phase}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
