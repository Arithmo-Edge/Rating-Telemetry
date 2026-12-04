'use client';

import React, { useMemo, useState } from 'react';
import { SHADOW_BOTS, computeAntiFarmLock } from '@/data/telemetry-registry';
import { TelemetrySlider } from '@/components/ui/TelemetrySlider';
import { CardSparkVisual } from '@/components/ui/TelemetryVisuals';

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
          className={`min-h-[38px] max-[480px]:w-full rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
            botElo === 380
              ? 'border-[#0284C7] bg-[#0284C7] text-white'
              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400 hover:text-sky-800'
          }`}
        >
          Spark BOT (380)
        </button>
        <button
          type="button"
          onClick={() => setBotElo(3140)}
          className={`min-h-[38px] max-[480px]:w-full rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
            botElo === 3140
              ? 'border-[#0284C7] bg-[#0284C7] text-white'
              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400 hover:text-sky-800'
          }`}
        >
          Apex BOT (3140)
        </button>
      </div>

      {/* Interactive Tester & Hard Lock Verdict */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-sky-300">
          <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
            INTERACTIVE ANTI-FARM LOCK TESTER
          </div>

          <TelemetrySlider
            id="af-solver-num"
            label="Your Live Domain Arena ELO"
            value={solverElo}
            min={0}
            max={3200}
            maxInput={3500}
            step={10}
            valueAccentClass="text-[#0284C7]"
            onChange={setSolverElo}
          />

          <TelemetrySlider
            id="af-bot-num"
            label="Selected Shadow Bot ELO (380–3140)"
            value={botElo}
            min={380}
            max={3140}
            maxInput={3140}
            step={10}
            valueAccentClass="text-[#D97706]"
            onChange={setBotElo}
          />
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-sky-300">
          <div className="flex items-center justify-between gap-2">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
              HARD UNRATED LOCK VERDICT
            </div>
            <CardSparkVisual variant="shield" accent={result.locked ? 'amber' : 'emerald'} />
          </div>
          <div
            className={`font-mono text-xl sm:text-2xl font-bold ${
              result.locked ? 'text-[#D97706]' : 'text-[#059669]'
            }`}
          >
            {result.badge}
          </div>
          <p className="text-sm leading-relaxed text-[#475569]">{result.ruleText}</p>
          <div className="mt-auto border-t border-slate-200 pt-3 font-mono text-xs text-[#475569] tabular-nums">
            Bot vs Live Arena Differential: {result.diff >= 0 ? '+' : ''}
            {result.diff} ELO
          </div>
        </div>
      </div>

      {/* Protected Unrated Environments & Zero Pay-to-Win */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-5">
          <div className="flex items-center justify-between gap-2">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7]">
              ZERO ELO IMPACT MODES
            </div>
            <CardSparkVisual variant="layers" accent="cyan" />
          </div>
          <h3 className="font-display text-lg font-bold text-[#0F172A]">
            Protected Unrated Environments
          </h3>
          <ul className="list-disc pl-5 flex flex-col gap-1.5 text-sm text-[#475569]">
            <li>Virtual Practice (Portal #13)</li>
            <li>Contests played in explicit Unrated Mode</li>
            <li>Mega rounds outside a solver&apos;s eligible ELO segment boundary</li>
            <li>Default URL Direct Rival Challenges (unless mutually toggled to Rated)</li>
          </ul>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-5">
          <div className="flex items-center justify-between gap-2">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#059669]">
              CORE INTEGRITY COVENANT
            </div>
            <CardSparkVisual variant="shield" accent="emerald" />
          </div>
          <div className="font-mono text-3xl font-bold text-[#059669]">
            Zero Pay-to-Win
          </div>
          <h3 className="font-display text-lg font-bold text-[#0F172A]">
            Zero Pay-to-Win Guarantee
          </h3>
          <p className="text-sm leading-relaxed text-[#475569]">
            No paid subscription (Plus, Pro, Singularity) or Pay-As-You-Go tokens can ever directly
            purchase, boost, or protect ELO ratings.
          </p>
        </div>
      </div>

      {/* 12 Shadow Bots Table (Responsive Vertical Cards <768px) */}
      <div className="w-full md:overflow-x-auto lg:overflow-visible md:rounded-xl md:border md:border-slate-200 md:bg-white md:shadow-sm">
        <table className="telemetry-table block md:table w-full md:min-w-[680px] lg:min-w-full border-separate border-spacing-0 text-left text-sm">
          <thead className="hidden md:table-header-group lg:sticky lg:top-16 z-20 bg-slate-900 text-white">
            <tr className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-100">
              <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 whitespace-nowrap rounded-tl-xl">
                Bot #
              </th>
              <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 whitespace-nowrap">
                Shadow Bot Persona
              </th>
              <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 text-right whitespace-nowrap">
                Target ELO
              </th>
              <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5">
                Calibration Scope
              </th>
              <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 text-right whitespace-nowrap rounded-tr-xl">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {SHADOW_BOTS.map((b) => (
              <tr
                key={b.id}
                className="block md:table-row rounded-xl border border-slate-200/90 bg-white p-4 mb-3.5 shadow-sm transition-colors hover:bg-sky-50/70 md:rounded-none md:border-0 md:p-0 md:mb-0 md:shadow-none"
              >
                {/* Mobile Vertical Card (<768px) */}
                <td colSpan={5} className="block md:hidden border-0 p-0">
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-xs font-bold text-[#D97706]">
                        #{String(b.id).padStart(2, '0')} · {b.archetype}
                      </span>
                      <span className="inline-flex items-center rounded-md border border-sky-200 bg-sky-50 px-2.5 py-0.5 font-mono text-xs font-bold text-[#0284C7] tabular-nums">
                        ELO: {b.targetElo}
                      </span>
                    </div>
                    <strong className="font-display text-base font-bold text-[#0F172A]">
                      {b.handle}
                    </strong>
                    <div className="rounded-lg border border-slate-200/80 bg-slate-50 p-3 text-xs text-[#475569]">
                      {b.purpose}
                    </div>
                    <button
                      type="button"
                      onClick={() => setBotElo(b.targetElo)}
                      className={`w-full rounded-lg border py-2.5 px-4 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                        botElo === b.targetElo
                          ? 'border-[#0284C7] bg-[#0284C7] text-white'
                          : 'border-cyan-200 bg-cyan-50 text-cyan-700 hover:bg-cyan-100'
                      }`}
                    >
                      Test Against {b.handle} ({b.targetElo} ELO)
                    </button>
                  </div>
                </td>

                {/* Desktop Cells (>=768px) */}
                <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 font-mono text-xs font-bold text-[#D97706] whitespace-nowrap">
                  #{String(b.id).padStart(2, '0')}
                </td>
                <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 font-semibold text-[#0F172A] whitespace-nowrap">
                  {b.handle}
                </td>
                <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 text-right font-mono text-xs font-bold text-[#0284C7] tabular-nums whitespace-nowrap">
                  {b.targetElo}
                </td>
                <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 text-[#475569]">
                  {b.purpose}
                </td>
                <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => setBotElo(b.targetElo)}
                    className={`min-h-[32px] rounded-lg border px-3 py-1 font-mono text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      botElo === b.targetElo
                        ? 'border-[#0284C7] bg-[#0284C7] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400 hover:text-sky-800'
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
