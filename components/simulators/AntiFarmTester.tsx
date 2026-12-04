'use client';

import React, { useMemo, useState } from 'react';
import { SHADOW_BOTS, computeAntiFarmLock } from '@/data/telemetry-registry';

export function AntiFarmTester() {
  const [solverElo, setSolverElo] = useState<number>(1200);
  const [botElo, setBotElo] = useState<number>(880);

  const result = useMemo(
    () => computeAntiFarmLock({ solverArenaElo: solverElo, botElo }),
    [solverElo, botElo],
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-end gap-2.5">
        <button
          type="button"
          onClick={() => setBotElo(380)}
          className={`min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
            botElo === 380
              ? 'border-cyan-500 bg-cyan-500/15 text-white'
              : 'border-white/10 bg-[#111827]/75 text-slate-300 hover:border-cyan-500/40 hover:text-white'
          }`}
        >
          Spark BOT (380)
        </button>
        <button
          type="button"
          onClick={() => setBotElo(3140)}
          className={`min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
            botElo === 3140
              ? 'border-cyan-500 bg-cyan-500/15 text-white'
              : 'border-white/10 bg-[#111827]/75 text-slate-300 hover:border-cyan-500/40 hover:text-white'
          }`}
        >
          Apex BOT (3140)
        </button>
      </div>

      {/* Interactive Tester & Hard Lock Verdict */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-5 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <div className="font-mono text-xs tracking-wider text-cyan-400">
            INTERACTIVE ANTI-FARM LOCK TESTER
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2 text-sm">
              <label htmlFor="af-solver-num" className="font-semibold text-white">
                Your Live Domain Arena ELO
              </label>
              <span className="font-mono text-sm font-semibold text-cyan-400 tabular-nums">
                {solverElo}
              </span>
            </div>
            <div className="grid grid-cols-[1fr_104px] items-center gap-3">
              <input
                type="range"
                min={0}
                max={3200}
                step={10}
                value={Math.min(3200, solverElo)}
                onChange={(e) => setSolverElo(Number(e.target.value))}
                aria-label="Your Live Domain Arena ELO slider"
                className="telemetry-range"
              />
              <input
                id="af-solver-num"
                type="number"
                min={0}
                max={3500}
                step={1}
                value={solverElo}
                onChange={(e) => setSolverElo(Math.max(0, Number(e.target.value || 0)))}
                className="min-h-[40px] w-full rounded-lg border border-white/10 bg-[#090D16] px-3 py-1.5 font-mono text-sm text-white tabular-nums focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2 text-sm">
              <label htmlFor="af-bot-num" className="font-semibold text-white">
                Selected Shadow Bot ELO (380–3140)
              </label>
              <span className="font-mono text-sm font-semibold text-amber-400 tabular-nums">
                {botElo}
              </span>
            </div>
            <div className="grid grid-cols-[1fr_104px] items-center gap-3">
              <input
                type="range"
                min={380}
                max={3140}
                step={10}
                value={botElo}
                onChange={(e) => setBotElo(Number(e.target.value))}
                aria-label="Selected Shadow Bot ELO slider"
                className="telemetry-range"
              />
              <input
                id="af-bot-num"
                type="number"
                min={380}
                max={3140}
                step={1}
                value={botElo}
                onChange={(e) =>
                  setBotElo(Math.min(3140, Math.max(380, Number(e.target.value || 380))))
                }
                className="min-h-[40px] w-full rounded-lg border border-white/10 bg-[#090D16] px-3 py-1.5 font-mono text-sm text-white tabular-nums focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <div className="font-mono text-xs tracking-wider text-cyan-400">
            HARD UNRATED LOCK VERDICT
          </div>
          <div
            className={`font-mono text-xl sm:text-2xl font-bold ${
              result.locked ? 'text-amber-400' : 'text-emerald-400'
            }`}
          >
            {result.badge}
          </div>
          <p className="text-sm leading-relaxed text-slate-300">{result.ruleText}</p>
          <div className="mt-auto border-t border-white/10 pt-3 font-mono text-xs text-slate-400 tabular-nums">
            Bot vs Live Arena Differential: {result.diff >= 0 ? '+' : ''}
            {result.diff} ELO
          </div>
        </div>
      </div>

      {/* Protected Unrated Environments & Zero Pay-to-Win */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <div className="font-mono text-xs tracking-wider text-cyan-400">
            ZERO ELO IMPACT MODES
          </div>
          <h3 className="font-display text-lg font-semibold text-white">
            Protected Unrated Environments
          </h3>
          <ul className="list-disc pl-5 flex flex-col gap-1.5 text-sm text-slate-300">
            <li>Virtual Practice (Portal #13)</li>
            <li>Contests played in explicit Unrated Mode</li>
            <li>Mega rounds outside a solver&apos;s eligible ELO segment boundary</li>
            <li>Default URL Direct Rival Challenges (unless mutually toggled to Rated)</li>
          </ul>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#111827]/75 p-5 transition-colors hover:border-cyan-500/40">
          <div className="font-mono text-xs tracking-wider text-cyan-400">
            CORE INTEGRITY COVENANT
          </div>
          <div className="font-mono text-3xl font-bold text-emerald-400">
            Zero Pay-to-Win
          </div>
          <h3 className="font-display text-lg font-semibold text-white">
            Zero Pay-to-Win Guarantee
          </h3>
          <p className="text-sm leading-relaxed text-slate-300">
            No paid subscription (Plus, Pro, Singularity) or Pay-As-You-Go tokens can ever directly
            purchase, boost, or protect ELO ratings.
          </p>
        </div>
      </div>

      {/* 12 Shadow Bots Table */}
      <div className="telemetry-table-scroll w-full rounded-xl border border-white/10 bg-[#090D16]/75">
        <table className="telemetry-table w-full min-w-[680px] border-collapse text-left text-sm">
          <thead className="sticky top-16 z-10 border-b border-white/10 bg-[#111827]/95 backdrop-blur-md">
            <tr className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <th className="px-4 py-3.5 whitespace-nowrap">Bot #</th>
              <th className="px-4 py-3.5 whitespace-nowrap">Shadow Bot Persona</th>
              <th className="px-4 py-3.5 text-right whitespace-nowrap">Target ELO</th>
              <th className="px-4 py-3.5">Calibration Scope</th>
              <th className="px-4 py-3.5 text-right whitespace-nowrap">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {SHADOW_BOTS.map((b) => (
              <tr key={b.id} className="transition-colors hover:bg-cyan-500/[0.04]">
                <td className="px-4 py-3.5 font-mono text-xs font-semibold text-amber-400 whitespace-nowrap">
                  #{String(b.id).padStart(2, '0')}
                </td>
                <td className="px-4 py-3.5 font-semibold text-white whitespace-nowrap">
                  {b.handle}
                </td>
                <td className="px-4 py-3.5 text-right font-mono text-xs font-semibold text-cyan-400 tabular-nums whitespace-nowrap">
                  {b.targetElo}
                </td>
                <td className="px-4 py-3.5 text-slate-300">{b.purpose}</td>
                <td className="px-4 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => setBotElo(b.targetElo)}
                    className={`min-h-[32px] rounded-lg border px-3 py-1 font-mono text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      botElo === b.targetElo
                        ? 'border-cyan-500 bg-cyan-500/20 text-white'
                        : 'border-white/10 bg-[#111827] text-slate-300 hover:border-cyan-500/40 hover:text-white'
                    }`}
                  >
                    Test {b.targetElo}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
