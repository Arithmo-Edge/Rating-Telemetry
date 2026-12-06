'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Menu,
  Search,
  X,
} from 'lucide-react';
import {
  ACADEMY_DIVISIONS,
  ACADEMY_MEMBER_RANK_TIERS,
  ALL_ROUNDER_RANK_TIERS,
  CHAMPIONSHIP_CALIBRATION_CURVE,
  CHAMPIONSHIP_RANK_TIERS,
  CONTRIBUTION_RANK_TIERS,
  CORE_ARENA_RANK_BANDS,
  DYNAMIC_EXPECTATION_MODELS,
  ECOSYSTEM_PORTAL_STATUSES,
  HQ_MERIT_LADDER,
  ROUTES,
  SHADOW_BOTS,
  SITE_META,
  STAGED_ROLLOUT_PHASES,
  TWENTY_ELO_TRACKS,
} from '@/data/telemetry-registry';
import { BrandEmblem } from '@/components/ui/BrandEmblem';
import { useToast } from '@/components/ui/ToastProvider';

interface SearchEntry {
  kind: string;
  title: string;
  subtitle: string;
  href: string;
  searchBlob: string;
}

function normalizePath(pathname: string) {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { copyText } = useToast();

  const [mounted, setMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const prevPathRef = useRef<string | null>(null);

  const normalizedPath = normalizePath(pathname || '/');
  const activeRoute =
    ROUTES.find((r) => normalizePath(r.href) === normalizedPath) || ROUTES[0];

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close overlays cleanly and scroll to top on route transitions
  useEffect(() => {
    setIsMenuOpen(false);
    setIsSearchOpen(false);
    if (prevPathRef.current !== null && prevPathRef.current !== normalizedPath) {
      if (typeof window !== 'undefined' && !window.location.hash) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }
    prevPathRef.current = normalizedPath;
  }, [normalizedPath]);

  const searchableItems = useMemo<SearchEntry[]>(() => {
    const rawEntries: Omit<SearchEntry, 'searchBlob'>[] = [
      ...ROUTES.map((r) => ({
        kind: 'Route',
        title: r.fullTitle,
        subtitle: `${SITE_META.canonicalBase}${r.path} · ${r.description}`,
        href: r.href,
      })),
      ...TWENTY_ELO_TRACKS.map((t) => ({
        kind: t.code,
        title: `${t.name} (${t.domain})`,
        subtitle: `Track #${String(t.id).padStart(2, '0')} · Seed ${t.startSeed} · ${t.formula}`,
        href: t.href,
      })),
      {
        kind: 'Formula',
        title: 'Domain Arena Weighted (70/30) = Math.round((0.70 × Expert ELO) + (0.30 × General ELO))',
        subtitle: 'Tracks #11–#15 · Initial State: round(0.70 × 0 + 0.30 × 200) = 60',
        href: '/core-arenas#three-tier-breakdown',
      },
      {
        kind: 'Formula',
        title:
          'TRK-16 = round(240 + RMS(Arena_ELO_i - 60) + 0.075 × (Championship + Active Member Academy), 2)',
        subtitle:
          'Track #16 · Starts at 240.00 · Portal #10 (1500+ & 6 clean matches) & Top 128 World Cup',
        href: '/all-rounder#all-rounder-calculator',
      },
      {
        kind: 'Formula',
        title: 'Group Academy ELO = Avg(Top 50% Roster) + Group Clash + Top 3 Members',
        subtitle:
          'Track #20 (Non-Monotonic) · Active Member Academy feeds 0.075× to TRK-16 (freezes on exit)',
        href: '/academy-elo#group-academy-layer',
      },
      {
        kind: 'Rule',
        title: 'Championship ELO Seed 0 · 500-Baseline First 6 Contests',
        subtitle: `Actual Seed 0 w/ 500-Baseline 6-Contest Calibration · ${CHAMPIONSHIP_CALIBRATION_CURVE.map(
          (p) => `${p.label}: ${p.displayElo}`,
        ).join(' → ')}`,
        href: '/championship-elo#calibration-curve',
      },
      {
        kind: 'Rule',
        title: 'Anti-Farming Lock Rule (Bot ELO < Solver Arena ELO)',
        subtitle: '12 Shadow Bots (Spark BOT 380 to Apex BOT 3140) · Zero Pay-to-Win Guarantee',
        href: '/merit-elo#anti-farm-tester',
      },
      ...STAGED_ROLLOUT_PHASES.map((phase) => ({
        kind: phase.dateWindow,
        title: `${phase.title} (${phase.statusLabel})`,
        subtitle: phase.summary,
        href: '/#portal-directory',
      })),
      ...ECOSYSTEM_PORTAL_STATUSES.map((portal) => ({
        kind: portal.portalCode,
        title: `${portal.name} · ${portal.statusBadge}`,
        subtitle: portal.description,
        href: portal.href || '/',
      })),
      ...DYNAMIC_EXPECTATION_MODELS.map((m) => ({
        kind: 'Expectation',
        title: `${m.scope}: ${m.formula}`,
        subtitle: m.domains,
        href: '/core-arenas#expectation-and-promotion',
      })),
      ...HQ_MERIT_LADDER.map((t) => ({
        kind: 'HQ Tier',
        title: `${t.tier} (${t.threshold})`,
        subtitle: `${t.perk} · ${t.authority}`,
        href: '/merit-elo#hq-merit-ladder',
      })),
      ...SHADOW_BOTS.map((b) => ({
        kind: `Bot #${b.id}`,
        title: `${b.handle} (${b.targetElo} ELO)`,
        subtitle: `${b.domain} · ${b.purpose}`,
        href: '/merit-elo#anti-farm-tester',
      })),
      ...CORE_ARENA_RANK_BANDS.map((band) => ({
        kind: `Arena ${band.band}`,
        title: `${band.nt} · ${band.alg} · ${band.geo} · ${band.comb} · ${band.mixed}`,
        subtitle: `Arena Weighted (70/30) = Math.round((0.70 × Expert) + (0.30 × General)) · ${band.significance}`,
        href: '/tiers-and-ranks#core-arenas-ranks',
      })),
      ...ALL_ROUNDER_RANK_TIERS.map((tier) => ({
        kind: `Track #16 · ${tier.band}`,
        title: tier.title,
        subtitle: `All-Rounder Rank · ${tier.significance}`,
        href: '/tiers-and-ranks#all-rounder-ranks',
      })),
      ...CHAMPIONSHIP_RANK_TIERS.map((tier) => ({
        kind: `Track #17 · ${tier.band}`,
        title: tier.title,
        subtitle: `Championship Rank · ${tier.significance}`,
        href: '/tiers-and-ranks#championship-ranks',
      })),
      ...CONTRIBUTION_RANK_TIERS.map((tier) => ({
        kind: `Track #18 · ${tier.band}`,
        title: tier.title,
        subtitle: `Contribution Rank · ${tier.significance}`,
        href: '/tiers-and-ranks#contribution-ranks',
      })),
      ...ACADEMY_DIVISIONS.map((div) => ({
        kind: `Academy ${div.num}`,
        title: `${div.num} — ${div.name} (${div.rangeLabel})`,
        subtitle: `Group Academy Division · Cap ${div.capLabel}`,
        href: '/tiers-and-ranks#academy-ranks',
      })),
      ...ACADEMY_MEMBER_RANK_TIERS.map((tier) => ({
        kind: `Track #20 · ${tier.band}`,
        title: tier.title,
        subtitle: `Member Academy Rank · ${tier.significance}`,
        href: '/tiers-and-ranks#academy-ranks',
      })),
    ];

    return rawEntries.map((entry) => ({
      ...entry,
      searchBlob: `${entry.kind} ${entry.title} ${entry.subtitle}`.toLowerCase(),
    }));
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchableItems.slice(0, 16);
    const tokens = q.split(/\s+/).filter(Boolean);
    return searchableItems
      .filter((item) => tokens.every((tok) => item.searchBlob.includes(tok)))
      .slice(0, 24);
  }, [query, searchableItems]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isSearchOpen]);

  const openSearch = useCallback(() => {
    setIsMenuOpen(false);
    setQuery('');
    setActiveIndex(0);
    setIsSearchOpen(true);
  }, []);

  const openMenu = useCallback(() => {
    setIsSearchOpen(false);
    setIsMenuOpen(true);
  }, []);

  // Global Ctrl+K / Cmd+K (capture phase) and Escape shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        e.stopPropagation();
        setIsMenuOpen(false);
        setIsSearchOpen((prev) => {
          if (!prev) {
            setQuery('');
            setActiveIndex(0);
          }
          return !prev;
        });
      } else if (e.key === 'Escape') {
        setIsMenuOpen(false);
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, []);

  // Lock page scroll while drawer or search modal is visible
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (isMenuOpen || isSearchOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [isMenuOpen, isSearchOpen]);

  // Reliably focus the search input after portal mount
  useEffect(() => {
    if (!isSearchOpen) return;
    const rafId = requestAnimationFrame(() => {
      searchInputRef.current?.focus();
    });
    const timerId = setTimeout(() => {
      searchInputRef.current?.focus();
    }, 35);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
    };
  }, [isSearchOpen]);

  const navigateToResult = useCallback(
    (href: string) => {
      setIsSearchOpen(false);
      setIsMenuOpen(false);
      router.push(href);
    },
    [router],
  );

  const handlePaletteKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      setIsSearchOpen(false);
      return;
    }
    if (filteredItems.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => {
        const next = (prev + 1) % filteredItems.length;
        listRef.current
          ?.querySelector<HTMLElement>(`[data-palette-idx="${next}"]`)
          ?.scrollIntoView({ block: 'nearest' });
        return next;
      });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => {
        const next = (prev - 1 + filteredItems.length) % filteredItems.length;
        listRef.current
          ?.querySelector<HTMLElement>(`[data-palette-idx="${next}"]`)
          ?.scrollIntoView({ block: 'nearest' });
        return next;
      });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = filteredItems[activeIndex] || filteredItems[0];
      if (target) {
        navigateToResult(target.href);
      }
    }
  };

  const handleDrawerCopyUrl = async () => {
    await copyText(`${SITE_META.canonicalBase}${activeRoute.path}`, 'Copied to clipboard');
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const drawerPortal =
    mounted && isMenuOpen
      ? createPortal(
          <div className="fixed inset-0 z-[9999] flex justify-end" role="presentation">
            {/* Dark Blur Backdrop */}
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
              onClick={() => setIsMenuOpen(false)}
              aria-hidden="true"
            />

            {/* Right Slide-Over Navigation Drawer */}
            <aside
              role="dialog"
              aria-modal="true"
              aria-label="20-ELO Telemetry Navigation Drawer"
              className="fixed inset-y-0 right-0 z-[9999] flex w-80 sm:w-96 max-w-full flex-col gap-5 border-l border-cyan-500/25 bg-[#0B1120] p-5 text-white shadow-2xl overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <BrandEmblem className="h-7 w-7" />
                  <span className="font-display text-sm font-bold text-slate-100 truncate">
                    20-ELO Telemetry Routes
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close Menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#111827] text-slate-300 transition-colors hover:border-cyan-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer shrink-0"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={openSearch}
                className="flex w-full items-center justify-between rounded-lg border border-cyan-500/35 bg-cyan-500/10 px-3.5 py-2.5 text-sm font-medium text-cyan-200 transition-colors hover:border-cyan-400 hover:bg-cyan-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Search className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  <span>Search 20-ELO Tracks</span>
                </span>
                <kbd className="rounded border border-cyan-400/30 bg-[#0B1120] px-1.5 py-0.5 font-mono text-[11px] text-cyan-200 whitespace-nowrap">
                  Ctrl+K
                </kbd>
              </button>

              <nav className="flex flex-col gap-2" aria-label="Canonical Telemetry Routes">
                {ROUTES.map((route) => {
                  const isActive = normalizePath(route.href) === normalizedPath;
                  return (
                    <Link
                      key={route.id}
                      href={route.href}
                      onClick={() => setIsMenuOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                        isActive
                          ? 'border-cyan-400/70 bg-cyan-500/15 text-white'
                          : 'border-white/10 bg-[#111827]/85 text-slate-300 hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-white'
                      }`}
                    >
                      <span className="truncate">{route.label}</span>
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-xs whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-400/40'
                            : 'bg-white/5 text-cyan-300 border border-white/10'
                        }`}
                      >
                        {isActive ? 'Active' : 'Open →'}
                      </span>
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-auto flex flex-col gap-2.5 border-t border-white/10 pt-4 text-xs text-slate-400">
                <div>
                  <strong className="text-slate-200">Powered by:</strong> {SITE_META.poweredBy}
                </div>
                <div>
                  <strong className="text-slate-200">Co-Founders:</strong> Rayaan Tasnim
                  (@rayaantasnim) &amp; Jalees Habib (@jaleeshabib)
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDrawerCopyUrl}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 font-mono text-xs transition-colors cursor-pointer whitespace-nowrap ${
                      copiedUrl
                        ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                        : 'border-cyan-500/35 bg-cyan-500/10 text-cyan-300 hover:border-cyan-400 hover:text-white'
                    }`}
                  >
                    {copiedUrl ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedUrl ? 'Copied' : 'Copy URL'}</span>
                  </button>
                  <a
                    href={SITE_META.sourceRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-indigo-400/40 bg-indigo-500/15 px-3 font-mono text-xs text-indigo-200 transition-colors hover:border-indigo-300 hover:text-white whitespace-nowrap"
                  >
                    <span>GitHub Repository</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>
          </div>,
          document.body,
        )
      : null;

  const searchPortal =
    mounted && isSearchOpen
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search 20-ELO Tracks, Formulas, Rules, and Routes"
            className="fixed inset-0 z-[9999] flex items-start justify-center bg-black/60 backdrop-blur-sm px-4 pt-16 sm:pt-20 pb-6"
            onClick={() => setIsSearchOpen(false)}
          >
            <div
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-cyan-500/35 bg-[#0B1120] text-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
                <Search className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
                <input
                  ref={searchInputRef}
                  autoFocus
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handlePaletteKeyDown}
                  aria-activedescendant={
                    filteredItems[activeIndex] ? `palette-item-${activeIndex}` : undefined
                  }
                  placeholder="Filter 7 routes & 20 tracks (TRK-01..TRK-20, formulas, domains)..."
                  className="w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  aria-label="Close Search"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#111827] text-slate-300 hover:border-cyan-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer shrink-0"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div
                ref={listRef}
                role="listbox"
                aria-label="Search Results"
                className="max-h-[420px] overflow-y-auto p-2.5 flex flex-col gap-1.5"
              >
                {filteredItems.length === 0 ? (
                  <div className="py-8 text-center text-sm text-slate-400">
                    No matching 20-ELO tracks, formulas, Shadow Bots, or routes found.
                  </div>
                ) : (
                  filteredItems.map((item, idx) => {
                    const isFocused = idx === activeIndex;
                    return (
                      <button
                        key={`${item.kind}-${idx}`}
                        id={`palette-item-${idx}`}
                        data-palette-idx={idx}
                        role="option"
                        aria-selected={isFocused}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => navigateToResult(item.href)}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer ${
                          isFocused
                            ? 'border-cyan-400/60 bg-cyan-500/20'
                            : 'border-transparent bg-[#111827]/75 hover:border-cyan-500/40 hover:bg-cyan-500/10'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-slate-100">
                            {item.title}
                          </div>
                          <div className="truncate text-xs text-slate-400">{item.subtitle}</div>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded border border-cyan-500/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-xs text-cyan-300 whitespace-nowrap shrink-0">
                          <span>{item.kind}</span>
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </button>
                    );
                  })
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0F172A] px-4 py-2 font-mono text-[11px] text-slate-400">
                <span>↑/↓ Navigate · Enter Open · Esc Close</span>
                <span>20 Tracks · 7 Routes · 12 Shadow Bots</span>
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <header className="sticky top-0 z-50 h-16 border-b border-white/10 bg-[#0B1120]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand Zone */}
          <Link
            href="/"
            className="flex items-center gap-3 min-w-0 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
            aria-label="Arithmo-Edge Home"
          >
            <BrandEmblem className="h-9 w-9 transition-transform duration-200 group-hover:scale-105" />
            <span className="flex flex-col leading-tight">
              <span className="font-display text-sm sm:text-[15px] font-bold tracking-[0.06em] text-slate-50 whitespace-nowrap">
                ARITHMO-EDGE
              </span>
              <span className="hidden sm:block font-mono text-[10px] tracking-[0.11em] text-cyan-400 whitespace-nowrap">
                20-ELO RATING TELEMETRY
              </span>
            </span>
          </Link>

          {/* Right Controls: Active Route Indicator + Ctrl+K Trigger + Slide-Over Drawer Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div
              className="hidden md:inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#111827]/90 px-3 py-1.5 font-mono text-xs text-slate-300 whitespace-nowrap shrink-0"
              aria-label={`Active route: ${activeRoute.label}`}
            >
              <span className="text-slate-400">Active:</span>
              <strong className="font-semibold text-cyan-400">{activeRoute.label}</strong>
            </div>

            {/* Desktop Interactive Search Trigger */}
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search tracks (Ctrl+K)"
              aria-haspopup="dialog"
              aria-expanded={isSearchOpen}
              className="hidden md:inline-flex h-10 items-center gap-3 rounded-lg border border-white/15 bg-[#111827] px-3.5 text-sm text-slate-200 transition-colors hover:border-cyan-400 hover:bg-[#172033] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Search className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
              <span className="text-xs text-slate-300">Search tracks...</span>
              <kbd className="rounded border border-white/20 bg-[#0B1120] px-1.5 py-0.5 font-mono text-[11px] font-medium text-cyan-300">
                Ctrl + K
              </kbd>
            </button>

            {/* Mobile Collapsed Search Icon Button */}
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search 20-ELO Tracks"
              aria-haspopup="dialog"
              aria-expanded={isSearchOpen}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#111827] text-cyan-400 hover:border-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer shrink-0"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Slide-Over Menu Drawer Trigger */}
            <button
              type="button"
              onClick={openMenu}
              aria-label="Open Navigation Menu"
              aria-haspopup="dialog"
              aria-expanded={isMenuOpen}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-indigo-400/45 bg-[#111827] px-3.5 text-sm font-medium text-white transition-colors hover:border-cyan-400 hover:bg-[#172033] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Menu className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
        {/* 2px Cyan Reading Progress Bar Scrubbed by GSAP ScrollTrigger */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden bg-white/10"
        >
          <div
            data-gsap="scroll-progress"
            className="h-full w-full origin-left scale-x-0 bg-[#06B6D4] shadow-[0_0_8px_rgba(6,182,212,0.65)]"
          />
        </div>
      </header>

      {drawerPortal}
      {searchPortal}
    </>
  );
}
