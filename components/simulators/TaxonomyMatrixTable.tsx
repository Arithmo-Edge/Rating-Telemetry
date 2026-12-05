'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Copy, Search } from 'lucide-react';
import { TWENTY_ELO_TRACKS } from '@/data/telemetry-registry';
import type { TrackCategory } from '@/types/telemetry';
import { useToast } from '@/components/ui/ToastProvider';

type FilterTab = 'All' | 'General Arena' | 'Expert Arena' | 'Weighted Arena' | 'Macro';

const FILTER_TABS: Array<{ id: FilterTab; label: string }> = [
  { id: 'All', label: 'All 20 Tracks' },
  { id: 'General Arena', label: 'General (#01–#05)' },
  { id: 'Expert Arena', label: 'Expert (#06–#10)' },
  { id: 'Weighted Arena', label: 'Weighted Arenas (#11–#15)' },
  { id: 'Macro', label: 'Macro & Merit (#16–#20)' },
];

export function getCategoryBadgeClass(category: TrackCategory): string {
  switch (category) {
    case 'General Arena':
      return 'border-sky-200 bg-sky-50 text-sky-700';
    case 'Expert Arena':
      return 'border-indigo-200 bg-indigo-50 text-indigo-700';
    case 'Weighted Arena':
      return 'border-emerald-200 bg-emerald-50 text-emerald-700';
    default:
      return 'border-amber-200 bg-amber-50 text-amber-800';
  }
}

export function TaxonomyMatrixTable() {
  const { copyText } = useToast();
  const [activeCategory, setActiveCategory] = useState<FilterTab>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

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

  const handleCopyFormula = async (code: string, formula: string) => {
    await copyText(formula, 'Copied to clipboard');
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode((prev) => (prev === code ? null : prev));
    }, 2000);
  };

  return (
    <div className="flex w-full flex-col gap-5">
      {/* Responsive Toolbar: Filter Tabs stacked cleanly above full-width Search Input on mobile */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div
          className="flex flex-wrap items-center gap-2"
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
                className={`min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-[#0284C7] bg-[#0284C7] text-white shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400 hover:bg-sky-50 hover:text-sky-800'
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
            className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs text-[#0F172A] placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Desktop 5-Column Consolidated Table (>=768px) & Mobile Vertical Stacked Cards (<768px) */}
      <div className="w-full md:overflow-x-auto lg:overflow-visible md:rounded-xl md:border md:border-slate-200 md:bg-white md:shadow-sm">
        <table className="telemetry-table block md:table w-full md:min-w-[780px] lg:min-w-full border-separate border-spacing-0 text-left text-sm">
          <thead className="hidden md:table-header-group lg:sticky lg:top-16 z-20 bg-slate-900 text-white">
            <tr className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-100">
              <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 whitespace-nowrap rounded-tl-xl">
                Track
              </th>
              <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 whitespace-nowrap">
                Category
              </th>
              <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 text-right whitespace-nowrap">
                Start Seed
              </th>
              <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 min-w-[300px]">
                Telemetry Formula &amp; Settlement
              </th>
              <th className="border-b border-slate-700 bg-slate-900 px-4 py-3.5 text-right whitespace-nowrap rounded-tr-xl">
                Endpoint
              </th>
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {filteredTracks.length === 0 ? (
              <tr className="block md:table-row rounded-xl border border-slate-200 bg-white p-6 md:border-0 md:p-0">
                <td
                  colSpan={5}
                  className="block md:table-cell px-4 py-6 md:py-8 text-center text-sm text-slate-500"
                >
                  No tracks match your current filter or search query.
                </td>
              </tr>
            ) : (
              filteredTracks.map((track) => {
                const isCopied = copiedCode === track.code;
                return (
                  <tr
                    key={track.code}
                    className="group block md:table-row rounded-xl border border-slate-200/90 bg-white p-4 mb-3.5 shadow-sm transition-colors hover:bg-sky-50/70 md:rounded-none md:border-0 md:p-0 md:mb-0 md:shadow-none"
                  >
                    {/* Mobile Vertical Card Layout (<768px) */}
                    <td colSpan={5} className="block md:hidden border-0 p-0">
                      <div className="flex flex-col">
                        {/* 1. Card Header Row (Flex Between) */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-700 whitespace-nowrap">
                              {track.code}
                            </span>
                            <span
                              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${getCategoryBadgeClass(
                                track.category,
                              )}`}
                            >
                              {track.category}
                            </span>
                          </div>
                          <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-xs font-bold text-[#0F172A] tabular-nums whitespace-nowrap">
                            Seed: {track.startSeed}
                          </span>
                        </div>

                        {/* 2. Card Title & Domain */}
                        <div className="flex flex-col gap-0.5">
                          <strong className="font-display text-base font-bold text-[#0F172A]">
                            {track.name}
                          </strong>
                          <span className="text-xs font-medium text-[#475569]">{track.domain}</span>
                          {track.rolloutTag && (
                            <span className="font-mono text-[11px] font-semibold text-[#0284C7]">
                              {track.rolloutTag}
                            </span>
                          )}
                        </div>

                        {/* 3. Formula & Settlement Box */}
                        <div className="my-3 flex items-start justify-between gap-2.5 rounded-lg border border-slate-200/80 bg-slate-50 p-3">
                          <span className="font-mono text-xs leading-relaxed text-[#475569]">
                            {track.formula}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyFormula(track.code, track.formula)}
                            aria-label={`Copy ${track.code} formula`}
                            title="Copy formula"
                            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition-colors cursor-pointer ${
                              isCopied
                                ? 'border-emerald-300 bg-emerald-50 text-emerald-600'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-sky-400 hover:text-sky-700'
                            }`}
                          >
                            {isCopied ? (
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                          </button>
                        </div>

                        {/* 4. Card Footer Action */}
                        <Link
                          href={track.href}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-cyan-200 bg-cyan-50 py-2.5 px-4 font-mono text-xs font-medium text-cyan-700 transition-colors hover:bg-cyan-100 whitespace-nowrap"
                        >
                          <span>/{track.route}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </td>

                    {/* Desktop Table Cells (>=768px) */}
                    <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 align-middle">
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-700 whitespace-nowrap">
                            {track.code}
                          </span>
                          <strong className="font-semibold text-[#0F172A]">{track.name}</strong>
                        </div>
                        <span className="text-xs text-[#475569]">
                          {track.domain}
                          {track.rolloutTag ? ` · ${track.rolloutTag}` : ''}
                        </span>
                      </div>
                    </td>

                    <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 align-middle">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${getCategoryBadgeClass(
                          track.category,
                        )}`}
                      >
                        {track.category}
                      </span>
                    </td>

                    <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 text-right align-middle">
                      <span className="inline-flex items-center justify-end rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-bold text-[#0F172A] tabular-nums whitespace-nowrap">
                        {track.startSeed}
                      </span>
                    </td>

                    <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 align-middle min-w-[300px]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs leading-relaxed text-[#475569]">
                          {track.formula}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyFormula(track.code, track.formula)}
                          aria-label={`Copy ${track.code} formula`}
                          title="Copy formula"
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border transition-all cursor-pointer ${
                            isCopied
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-600 opacity-100'
                              : 'border-slate-200 bg-slate-50 text-slate-500 opacity-80 hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700 group-hover:opacity-100'
                          }`}
                        >
                          {isCopied ? (
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </td>

                    <td className="hidden md:table-cell border-b border-slate-100 px-4 py-3.5 text-right align-middle">
                      <Link
                        href={track.href}
                        className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-mono text-xs font-semibold text-indigo-700 transition-colors hover:border-indigo-400 hover:bg-[#4F46E5] hover:text-white whitespace-nowrap"
                      >
                        <span>/{track.route}</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
