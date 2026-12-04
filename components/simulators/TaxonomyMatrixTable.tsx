'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Copy, Search } from 'lucide-react';
import { TWENTY_ELO_TRACKS } from '@/data/telemetry-registry';
import type { TrackCategory } from '@/types/telemetry';
import { useToast } from '@/components/ui/ToastProvider';

type FilterTab = 'All' | 'General Arena' | 'Expert Arena' | 'Arena Average' | 'Macro';

const FILTER_TABS: Array<{ id: FilterTab; label: string }> = [
  { id: 'All', label: 'All 20 Tracks' },
  { id: 'General Arena', label: 'General (#01–#05)' },
  { id: 'Expert Arena', label: 'Expert (#06–#10)' },
  { id: 'Arena Average', label: 'Averages (#11–#15)' },
  { id: 'Macro', label: 'Macro & Merit (#16–#20)' },
];

export function getCategoryBadgeClass(category: TrackCategory): string {
  switch (category) {
    case 'General Arena':
      return 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400';
    case 'Expert Arena':
      return 'border-violet-500/30 bg-violet-500/10 text-violet-400';
    case 'Arena Average':
      return 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400';
    default:
      return 'border-amber-500/30 bg-amber-500/10 text-amber-400';
  }
}

export function TaxonomyMatrixTable() {
  const { copyText } = useToast();
  const [activeCategory, setActiveCategory] = useState<FilterTab>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTracks = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return TWENTY_ELO_TRACKS.filter((t) => {
      const catMatch =
        activeCategory === 'All'
          ? true
          : activeCategory === 'Macro'
            ? [
                'Composite Macro',
                'Championship',
                'Ecosystem Merit',
                'Academy Dual-Layer',
              ].includes(t.category)
            : t.category === activeCategory;

      if (!catMatch) return false;
      if (!q) return true;

      return (
        t.code.toLowerCase().includes(q) ||
        t.name.toLowerCase().includes(q) ||
        t.domain.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        String(t.startSeed).includes(q) ||
        t.formula.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchTerm]);

  return (
    <div className="flex w-full flex-col gap-5">
      {/* Single-Row Filter Tabs + Live Search Input */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div
          className="telemetry-filter-row flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter 20-ELO Tracks by Category"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-cyan-500 bg-cyan-500/15 text-white'
                    : 'border-white/10 bg-[#111827]/75 text-slate-300 hover:border-cyan-500/40 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80 shrink-0">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter by track, seed, or formula..."
            aria-label="Filter 20-ELO taxonomy matrix"
            className="h-10 w-full rounded-lg border border-white/10 bg-[#090D16]/90 pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Full-Width 5-Column Consolidated Table */}
      <div className="telemetry-table-scroll w-full rounded-xl border border-white/10 bg-[#090D16]/75">
        <table className="telemetry-table w-full min-w-[780px] border-collapse text-left text-sm">
          <thead className="sticky top-16 z-10 border-b border-white/10 bg-[#111827]/95 backdrop-blur-md">
            <tr className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <th className="px-4 py-3.5 whitespace-nowrap">Track</th>
              <th className="px-4 py-3.5 whitespace-nowrap">Category</th>
              <th className="px-4 py-3.5 text-right whitespace-nowrap">Start Seed</th>
              <th className="px-4 py-3.5 min-w-[320px]">Telemetry Formula &amp; Settlement</th>
              <th className="px-4 py-3.5 text-right whitespace-nowrap">Endpoint</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredTracks.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-sm text-slate-400">
                  No tracks match your current filter or search query.
                </td>
              </tr>
            ) : (
              filteredTracks.map((track) => (
                <tr
                  key={track.code}
                  className="group transition-colors hover:bg-cyan-500/[0.04]"
                >
                  {/* Column 1: Track (TRK-XX badge + Bold Name + Domain Sub-label) */}
                  <td className="px-4 py-3.5 align-middle">
                    <div className="flex flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-300 whitespace-nowrap">
                          {track.code}
                        </span>
                        <strong className="font-semibold text-slate-50">
                          {track.name}
                        </strong>
                      </div>
                      <span className="text-xs text-slate-400">{track.domain}</span>
                    </div>
                  </td>

                  {/* Column 2: Category Pill Badge */}
                  <td className="px-4 py-3.5 align-middle">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium whitespace-nowrap ${getCategoryBadgeClass(
                        track.category,
                      )}`}
                    >
                      {track.category}
                    </span>
                  </td>

                  {/* Column 3: Start Seed */}
                  <td className="px-4 py-3.5 text-right align-middle">
                    <span className="inline-flex items-center justify-end rounded-md border border-white/10 bg-[#111827] px-2.5 py-1 font-mono text-xs font-semibold text-slate-100 tabular-nums whitespace-nowrap">
                      {track.startSeed}
                    </span>
                  </td>

                  {/* Column 4: Telemetry Formula & Settlement + Hover Copy */}
                  <td className="px-4 py-3.5 align-middle min-w-[320px]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs leading-relaxed text-slate-300">
                        {track.formula}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          copyText(track.formula, `Copied ${track.code} formula`)
                        }
                        aria-label={`Copy ${track.code} formula`}
                        title="Copy formula"
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/10 bg-[#111827] text-slate-400 opacity-70 transition-opacity hover:border-cyan-500/50 hover:text-cyan-300 group-hover:opacity-100 cursor-pointer"
                      >
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </td>

                  {/* Column 5: Clickable Next.js Endpoint Pill */}
                  <td className="px-4 py-3.5 text-right align-middle">
                    <Link
                      href={track.href}
                      className="inline-flex items-center gap-1 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-xs font-medium text-violet-300 transition-colors hover:border-violet-400 hover:bg-violet-500/20 hover:text-white whitespace-nowrap"
                    >
                      <span>/{track.route}</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
