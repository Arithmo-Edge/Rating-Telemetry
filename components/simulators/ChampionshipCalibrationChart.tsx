'use client';

import React, { useState } from 'react';
import { CHAMPIONSHIP_CALIBRATION_CURVE } from '@/data/telemetry-registry';

export function ChampionshipCalibrationChart() {
  const [selectedStep, setSelectedStep] = useState<number>(6);

  const selectedPt =
    CHAMPIONSHIP_CALIBRATION_CURVE.find((p) => p.step === selectedStep) ||
    CHAMPIONSHIP_CALIBRATION_CURVE[CHAMPIONSHIP_CALIBRATION_CURVE.length - 1];

  const w = 780;
  const h = 260;
  const padL = 56;
  const padR = 32;
  const padT = 26;
  const padB = 40;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const maxY = 640;

  const xAt = (i: number) =>
    padL + (i / (CHAMPIONSHIP_CALIBRATION_CURVE.length - 1)) * plotW;
  const yAt = (val: number) => padT + plotH - (val / maxY) * plotH;

  const linePath = CHAMPIONSHIP_CALIBRATION_CURVE.map(
    (pt, i) =>
      `${i === 0 ? 'M' : 'L'} ${xAt(i).toFixed(1)} ${yAt(pt.displayElo).toFixed(1)}`,
  ).join(' ');

  const areaPath = `${linePath} L ${xAt(
    CHAMPIONSHIP_CALIBRATION_CURVE.length - 1,
  ).toFixed(1)} ${yAt(0).toFixed(1)} L ${xAt(0).toFixed(1)} ${yAt(0).toFixed(1)} Z`;

  const ySeed = yAt(500);
  const yGrid = [0, 150, 300, 450, 600];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-5 rounded-xl border border-cyan-500/30 bg-[#111827]/75 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono text-xs tracking-wider text-cyan-400">
              CANONICAL RAMP-UP CURVE VISUALIZATION
            </div>
            <h3 className="mt-1 font-display text-lg font-semibold text-white">
              Consistent-Performer 6-Contest Calibration Window
            </h3>
          </div>
          <div className="telemetry-filter-row flex flex-wrap items-center gap-2">
            {CHAMPIONSHIP_CALIBRATION_CURVE.map((pt) => {
              const active = pt.step === selectedStep;
              return (
                <button
                  key={pt.step}
                  type="button"
                  onClick={() => setSelectedStep(pt.step)}
                  className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-cyan-500 bg-cyan-500/15 text-white'
                      : 'border-white/10 bg-[#090D16]/75 text-slate-300 hover:border-cyan-500/40 hover:text-white'
                  }`}
                >
                  {pt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <svg
            viewBox={`0 0 ${w} ${h}`}
            className="block h-auto w-full"
            role="img"
            aria-label="Canonical 500-Seed Championship Calibration Ramp-Up Curve"
          >
            <defs>
              <linearGradient id="champCurveFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.0" />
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
                    stroke="rgba(148,163,184,0.14)"
                    strokeWidth="1"
                  />
                  <text
                    x={padL - 10}
                    y={y + 4}
                    textAnchor="end"
                    fill="#94a3b8"
                    fontFamily="var(--font-mono), JetBrains Mono, monospace"
                    fontSize="11"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            <line
              x1={padL}
              y1={ySeed}
              x2={w - padR}
              y2={ySeed}
              stroke="#8B5CF6"
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />
            <text
              x={w - padR}
              y={ySeed - 7}
              textAnchor="end"
              fill="#a78bfa"
              fontFamily="var(--font-mono), JetBrains Mono, monospace"
              fontSize="11"
            >
              Invisible Backend Seed: 500
            </text>

            <path d={areaPath} fill="url(#champCurveFill)" />
            <path
              d={linePath}
              fill="none"
              stroke="#06B6D4"
              strokeWidth="2.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {CHAMPIONSHIP_CALIBRATION_CURVE.map((pt, i) => {
              const cx = xAt(i);
              const cy = yAt(pt.displayElo);
              const active = pt.step === selectedStep;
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
                    r={active ? 6.5 : 4.5}
                    fill={active ? '#F59E0B' : '#06B6D4'}
                    stroke="#090D16"
                    strokeWidth="2"
                  />
                  <text
                    x={cx}
                    y={cy - 12}
                    textAnchor="middle"
                    fill={active ? '#fcd34d' : '#e2e8f0'}
                    fontFamily="var(--font-mono), JetBrains Mono, monospace"
                    fontSize="11"
                    fontWeight="700"
                  >
                    {pt.displayElo}
                  </text>
                  <text
                    x={cx}
                    y={h - 12}
                    textAnchor="middle"
                    fill={active ? '#06B6D4' : '#94a3b8'}
                    fontFamily="var(--font-mono), JetBrains Mono, monospace"
                    fontSize="10.5"
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-white/10 pt-4">
          <div className="flex flex-col gap-1.5">
            <div className="font-mono text-xs tracking-wider text-cyan-400">
              {selectedPt.label.toUpperCase()} · {selectedPt.phase.toUpperCase()}
            </div>
            <div className="font-mono text-4xl font-bold text-cyan-400 tabular-nums">
              {selectedPt.displayElo}
            </div>
            <p className="text-sm leading-relaxed text-slate-300">{selectedPt.note}</p>
          </div>
          <div className="flex flex-col justify-center gap-2 font-mono text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-slate-400">Backend Calibration Anchor:</span>
              <strong className="text-violet-400">500 System Expectation Seed</strong>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-slate-400">Track #16 Cross-Feed (0.35 × ELO):</span>
              <strong className="text-amber-400 tabular-nums">
                +{(selectedPt.displayElo * 0.35).toFixed(1)} All-Rounder ELO
              </strong>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-slate-400">Calibration Phase:</span>
              <strong className="text-emerald-400">{selectedPt.phase}</strong>
            </div>
          </div>
        </div>

        <p className="border-t border-white/10 pt-3 font-mono text-xs leading-relaxed text-slate-400">
          Canonical consistent-performer benchmark curve: Pre-Round: 0 → Contest #1: 118 → Contest
          #2: 245 → Contest #3: 362 → Contest #4: 448 → Contest #6: 564 (with Contest #5: 510 as
          the interpolated transition step toward full 500-seed calibration).
        </p>
      </div>

      {/* Full Calibration Table */}
      <div className="telemetry-table-scroll w-full rounded-xl border border-white/10 bg-[#090D16]/75">
        <table className="telemetry-table w-full min-w-[680px] border-collapse text-left text-sm">
          <thead className="sticky top-16 z-10 border-b border-white/10 bg-[#111827]/95 backdrop-blur-md">
            <tr className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <th className="px-4 py-3.5 whitespace-nowrap">Stage</th>
              <th className="px-4 py-3.5 text-right whitespace-nowrap">Frontend Display ELO</th>
              <th className="px-4 py-3.5 text-right whitespace-nowrap">Backend Seed</th>
              <th className="px-4 py-3.5 text-right whitespace-nowrap">0.35 × All-Rounder Feed</th>
              <th className="px-4 py-3.5 whitespace-nowrap">Calibration Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {CHAMPIONSHIP_CALIBRATION_CURVE.map((pt) => (
              <tr
                key={pt.step}
                onClick={() => setSelectedStep(pt.step)}
                className="cursor-pointer transition-colors hover:bg-cyan-500/[0.04]"
              >
                <td className="px-4 py-3.5 font-semibold text-white whitespace-nowrap">
                  {pt.label}
                </td>
                <td className="px-4 py-3.5 text-right font-mono text-xs font-semibold text-cyan-400 tabular-nums whitespace-nowrap">
                  {pt.displayElo}
                </td>
                <td className="px-4 py-3.5 text-right font-mono text-xs font-semibold text-violet-400 tabular-nums whitespace-nowrap">
                  {pt.backendSeed}
                </td>
                <td className="px-4 py-3.5 text-right font-mono text-xs font-semibold text-amber-400 tabular-nums whitespace-nowrap">
                  +{(pt.displayElo * 0.35).toFixed(1)}
                </td>
                <td className="px-4 py-3.5 text-slate-300">{pt.phase}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
