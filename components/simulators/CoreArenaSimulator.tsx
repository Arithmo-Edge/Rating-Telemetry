'use client';

import React, { useMemo, useState } from 'react';
import {
  CORE_FIVE_DOMAINS,
  SEGMENT_RATING_CAPS,
  TWENTY_ELO_TRACKS,
  computeArenaAverage,
  resolveDivision,
} from '@/data/telemetry-registry';
import type { SegmentRatingCap } from '@/types/telemetry';
import { getCategoryBadgeClass } from '@/components/simulators/TaxonomyMatrixTable';

function formatSegmentText(seg: SegmentRatingCap, elo: number) {
  if (!seg.nextSegment || seg.nextThreshold === null) {
    return `${seg.name} (${seg.capLabel})`;
  }
  const needed = seg.nextThreshold - elo;
  return `${seg.name} (${seg.capLabel}) · +${needed} to ${seg.nextSegment}`;
}

export function CoreArenaSimulator() {
  const [selectedKey, setSelectedKey] = useState<string>('number-theory');
  const [genElo, setGenElo] = useState<number>(200);
  const [expElo, setExpElo] = useState<number>(0);

  const coreTracks = useMemo(() => TWENTY_ELO_TRACKS.filter((t) => t.id <= 15), []);
  const domain = useMemo(
    () => CORE_FIVE_DOMAINS.find((d) => d.key === selectedKey) || CORE_FIVE_DOMAINS[0],
    [selectedKey],
  );

  const arenaAvg = computeArenaAverage(genElo, expElo);
  const genSeg = resolveDivision(genElo, SEGMENT_RATING_CAPS);
  const expSeg = resolveDivision(expElo, SEGMENT_RATING_CAPS);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-end gap-3">
        <button
          type="button"
          onClick={() => {
            setGenElo(200);
            setExpElo(0);
          }}
          className="min-h-[38px] rounded-lg border border-white/10 bg-[#111827]/75 px-4 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-500/40 hover:text-white cursor-pointer whitespace-nowrap"
        >
          Reset Defaults (200 / 0)
        </button>
      </div>

      {/* Interactive Controls & Live Output */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-5 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <div className="flex flex-col gap-2">
            <label htmlFor="sim-arena-select" className="text-sm font-semibold text-white">
              Select Canonical Arena (#01 to #05)
            </label>
            <select
              id="sim-arena-select"
              value={selectedKey}
              onChange={(e) => setSelectedKey(e.target.value)}
              className="min-h-[42px] w-full rounded-lg border border-cyan-500/30 bg-[#090D16] px-3.5 py-2 text-sm font-medium text-slate-100 focus:border-cyan-400 focus:outline-none cursor-pointer"
            >
              {CORE_FIVE_DOMAINS.map((d) => (
                <option key={d.key} value={d.key}>
                  #{d.num} {d.name} (General {d.generalTrackNum} / Expert {d.expertTrackNum} / Mean{' '}
                  {d.arenaTrackNum})
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2 text-sm">
              <label htmlFor="sim-gen-num" className="font-semibold text-white">
                General ELO (Track {domain.generalTrackNum} · Default 200)
              </label>
              <span className="font-mono text-xs font-semibold text-cyan-400 tabular-nums">
                {genSeg.name}
              </span>
            </div>
            <div className="grid grid-cols-[1fr_110px] items-center gap-3">
              <input
                type="range"
                min={0}
                max={3200}
                step={10}
                value={Math.min(3200, genElo)}
                onChange={(e) => setGenElo(Number(e.target.value))}
                aria-label="General ELO slider"
                className="telemetry-range"
              />
              <input
                id="sim-gen-num"
                type="number"
                min={0}
                max={5000}
                step={1}
                value={genElo}
                onChange={(e) => setGenElo(Math.max(0, Number(e.target.value || 0)))}
                className="min-h-[40px] w-full rounded-lg border border-white/10 bg-[#090D16] px-3 py-1.5 font-mono text-sm text-white tabular-nums focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2 text-sm">
              <label htmlFor="sim-exp-num" className="font-semibold text-white">
                Expert ELO (Track {domain.expertTrackNum} · Default 0)
              </label>
              <span className="font-mono text-xs font-semibold text-violet-400 tabular-nums">
                {expSeg.name}
              </span>
            </div>
            <div className="grid grid-cols-[1fr_110px] items-center gap-3">
              <input
                type="range"
                min={0}
                max={3200}
                step={10}
                value={Math.min(3200, expElo)}
                onChange={(e) => setExpElo(Number(e.target.value))}
                aria-label="Expert ELO slider"
                className="telemetry-range"
              />
              <input
                id="sim-exp-num"
                type="number"
                min={0}
                max={5000}
                step={1}
                value={expElo}
                onChange={(e) => setExpElo(Math.max(0, Number(e.target.value || 0)))}
                className="min-h-[40px] w-full rounded-lg border border-white/10 bg-[#090D16] px-3 py-1.5 font-mono text-sm text-white tabular-nums focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <div className="font-mono text-xs tracking-wider text-cyan-400">
            TRACK {domain.arenaTrackNum} · #{domain.num} {domain.name.toUpperCase()} ARENA ELO
          </div>
          <div className="font-mono text-4xl font-bold text-emerald-400 tabular-nums">
            {arenaAvg.toFixed(1)}
          </div>
          <div className="rounded-lg border border-emerald-500/30 bg-[#090D16]/90 px-3.5 py-2.5 font-mono text-sm text-emerald-300 tabular-nums">
            ({genElo} + {expElo}) / 2 = {arenaAvg.toFixed(1)}
          </div>

          <div className="flex flex-col gap-2 border-t border-white/10 pt-3 font-mono text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-slate-400">Mapped Track IDs:</span>
              <strong className="text-cyan-400">
                General {domain.generalTrackNum} · Expert {domain.expertTrackNum} · Arena{' '}
                {domain.arenaTrackNum}
              </strong>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-slate-400">General Segment:</span>
              <strong className="text-cyan-400">{formatSegmentText(genSeg, genElo)}</strong>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-slate-400">Expert Segment:</span>
              <strong className="text-violet-400">{formatSegmentText(expSeg, expElo)}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 15-Track Matrix Table */}
      <div className="telemetry-table-scroll w-full rounded-xl border border-white/10 bg-[#090D16]/75">
        <table className="telemetry-table w-full min-w-[760px] border-collapse text-left text-sm">
          <thead className="sticky top-16 z-10 border-b border-white/10 bg-[#111827]/95 backdrop-blur-md">
            <tr className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <th className="px-4 py-3.5 whitespace-nowrap">Track ID</th>
              <th className="px-4 py-3.5 whitespace-nowrap">Arena</th>
              <th className="px-4 py-3.5 whitespace-nowrap">Tier Layer</th>
              <th className="px-4 py-3.5 text-right whitespace-nowrap">Starting ELO</th>
              <th className="px-4 py-3.5 min-w-[300px]">
                Canonical Formula / Trigger Specification
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {coreTracks.map((t) => (
              <tr key={t.code} className="transition-colors hover:bg-cyan-500/[0.04]">
                <td className="px-4 py-3.5 font-mono text-xs font-semibold text-cyan-300 whitespace-nowrap">
                  #{String(t.id).padStart(2, '0')} ({t.code})
                </td>
                <td className="px-4 py-3.5 font-semibold text-white whitespace-nowrap">
                  {t.domain}
                </td>
                <td className="px-4 py-3.5">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium whitespace-nowrap ${getCategoryBadgeClass(
                      t.category,
                    )}`}
                  >
                    {t.category}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-right font-mono text-xs font-semibold text-slate-100 tabular-nums whitespace-nowrap">
                  {t.startSeed}
                </td>
                <td className="px-4 py-3.5 font-mono text-xs text-slate-300">{t.formula}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
