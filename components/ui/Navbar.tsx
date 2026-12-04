'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowRight,
  Copy,
  ExternalLink,
  Menu,
  Search,
  X,
} from 'lucide-react';
import {
  CHAMPIONSHIP_CALIBRATION_CURVE,
  DYNAMIC_EXPECTATION_MODELS,
  HQ_MERIT_LADDER,
  ROUTES,
  SHADOW_BOTS,
  SITE_META,
  TWENTY_ELO_TRACKS,
} from '@/data/telemetry-registry';
import { BrandEmblem } from '@/components/ui/BrandEmblem';
import { useToast } from '@/components/ui/ToastProvider';

interface SearchEntry {
  kind: string;
  title: string;
  subtitle: string;
  href: string;
}

function normalizePath(pathname: string) {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { copyText } = useToast();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const normalizedPath = normalizePath(pathname || '/');
  const activeRoute =
    ROUTES.find((r) => normalizePath(r.href) === normalizedPath) || ROUTES[0];

  const searchableItems = useMemo<SearchEntry[]>(() => {
    const formulaAndRules: SearchEntry[] = [
      {
        kind: 'Formula',
        title: 'Domain Arena ELO = (General ELO + Expert ELO) / 2',
        subtitle: 'Tracks #11–#15 · Initial State: (200 + 0) / 2 = 100',
        href: '/core-arenas#three-tier-breakdown',
      },
      {
        kind: 'Formula',
        title:
          'Overall All-Rounder ELO = Sum(5 Arenas) + (0.35 × Championship) + (0.50 × Member Academy)',
        subtitle:
          'Track #16 · Starts at 500 · Portal #10 (1500+ & 6 clean matches) & Top 128 World Cup',
        href: '/all-rounder#all-rounder-calculator',
      },
      {
        kind: 'Formula',
        title: 'Group Academy ELO = Avg(Top 50% Roster) + Group Clash + Top 3 Members',
        subtitle:
          'Track #20 · Rising Guild (<=5,499), Premier League (<=8,999), Sovereign Citadel (Unlimited)',
        href: '/academy-elo#group-academy-layer',
      },
      {
        kind: 'Rule',
        title: '500-Seed Championship Calibration Curve',
        subtitle: `Frontend 0 vs Invisible 500 Seed · ${CHAMPIONSHIP_CALIBRATION_CURVE.map(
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
    ];

    return [
      ...ROUTES.map((r) => ({
        kind: 'Route',
        title: r.fullTitle,
        subtitle: `${SITE_META.canonicalBase}${r.path}`,
        href: r.href,
      })),
      ...TWENTY_ELO_TRACKS.map((t) => ({
        kind: t.code,
        title: `${t.name} (${t.domain})`,
        subtitle: `Seed ${t.startSeed} · ${t.formula}`,
        href: t.href,
      })),
      ...formulaAndRules,
      ...SHADOW_BOTS.map((b) => ({
        kind: `Bot #${b.id}`,
        title: `${b.handle} (${b.targetElo} ELO)`,
        subtitle: `${b.domain} · ${b.purpose}`,
        href: '/merit-elo#anti-farm-tester',
      })),
    ];
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchableItems.slice(0, 14);
    return searchableItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.kind.toLowerCase().includes(q),
      )
      .slice(0, 16);
  }, [query, searchableItems]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setDrawerOpen(false);
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setDrawerOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      const id = setTimeout(() => searchInputRef.current?.focus(), 20);
      return () => clearTimeout(id);
    }
  }, [searchOpen]);

  const openSearch = () => {
    setDrawerOpen(false);
    setQuery('');
    setSearchOpen(true);
  };

  return (
    <>
      <header className="sticky top-0 z-50 h-[68px] border-b border-white/10 bg-[#090D16]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand Zone (transparent SVG emblem with cyan glow) */}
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

          {/* Right Controls: Active Route Pill + Ctrl+K Trigger + Slide-Over Drawer Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Active Route Pill (hidden below 768px) */}
            <div
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111827]/90 px-3.5 py-1.5 font-mono text-xs text-slate-300 whitespace-nowrap shrink-0"
              aria-label={`Active route: ${activeRoute.label}`}
            >
              <span
                className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0"
                aria-hidden="true"
              />
              <span className="text-slate-400">Active:</span>
              <strong className="font-semibold text-cyan-400">{activeRoute.label}</strong>
            </div>

            {/* Desktop Interactive Search Input Trigger */}
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search 20-ELO Tracks (Ctrl+K)"
              className="hidden md:inline-flex h-10 items-center gap-3 rounded-lg border border-white/10 bg-[#111827]/90 px-3.5 text-sm text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
            >
              <Search className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
              <span className="text-xs text-slate-400">Search tracks...</span>
              <kbd className="rounded border border-white/15 bg-[#090D16] px-1.5 py-0.5 font-mono text-[11px] font-medium text-cyan-300">
                Ctrl + K
              </kbd>
            </button>

            {/* Mobile Collapsed Search Icon Button (max-width: 768px) */}
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search 20-ELO Tracks"
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111827]/90 text-cyan-400 hover:border-cyan-500/50 cursor-pointer shrink-0"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Menu Drawer Trigger */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open Navigation Menu"
              aria-expanded={drawerOpen}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-violet-500/35 bg-[#111827]/90 px-3.5 text-sm font-medium text-slate-100 transition-colors hover:border-violet-400 hover:bg-violet-500/15 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Menu className="h-4 w-4 text-violet-400 shrink-0" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Over Route Drawer */}
      <div
        className={`fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm transition-opacity duration-200 ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden={!drawerOpen}
      />
      <aside
        aria-label="20-ELO Telemetry Navigation Drawer"
        className={`telemetry-drawer-panel fixed top-0 right-0 z-[80] flex h-dvh w-[360px] max-w-[90vw] flex-col gap-5 border-l border-cyan-500/25 bg-[#090D16]/98 p-5 overflow-y-auto transition-transform duration-200 ease-out ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2.5">
            <BrandEmblem className="h-7 w-7" />
            <span className="font-display text-sm font-bold text-slate-100">
              20-ELO Telemetry Routes
            </span>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close Menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#111827] text-slate-300 hover:border-cyan-500/50 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={openSearch}
          className="flex md:hidden w-full items-center justify-between rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-2.5 text-sm font-medium text-cyan-300 cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>Search 20-ELO Tracks</span>
          </span>
          <kbd className="font-mono text-[11px] text-cyan-200">Ctrl+K</kbd>
        </button>

        <nav className="flex flex-col gap-2" aria-label="Canonical Telemetry Routes">
          {ROUTES.map((route) => {
            const isActive = normalizePath(route.href) === normalizedPath;
            return (
              <Link
                key={route.id}
                href={route.href}
                onClick={() => setDrawerOpen(false)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? 'border-cyan-500/60 bg-cyan-500/15 text-white'
                    : 'border-white/10 bg-[#111827]/75 text-slate-300 hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-white'
                }`}
              >
                <span className="truncate">{route.label}</span>
                <span className="font-mono text-xs text-cyan-400 whitespace-nowrap shrink-0">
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
            <strong className="text-slate-200">Co-Founders:</strong> Rayaan Tasnim (@rayaantasnim) &amp; Jalees Habib (@jaleeshabib)
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <a
              href={SITE_META.sourceRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/35 bg-violet-500/10 px-3 py-1.5 font-mono text-xs text-violet-300 hover:border-violet-400 whitespace-nowrap"
            >
              <span>GitHub Repository</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() =>
                copyText(`${SITE_META.canonicalBase}${activeRoute.path}`, 'Copied canonical URL')
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/35 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs text-cyan-300 hover:border-cyan-400 cursor-pointer whitespace-nowrap"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy URL</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Command Palette Modal (Ctrl+K / Cmd+K) */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search 20-ELO Tracks, Formulas, Rules, and Routes"
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/75 backdrop-blur-md px-4 pt-20 pb-6"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#111827] shadow-[0_24px_70px_rgba(0,0,0,0.75)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search TRK-01..TRK-20, formulas, Shadow Bots, HQ tiers, or routes..."
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close Search"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#090D16] text-slate-300 hover:border-cyan-500/40 hover:text-white cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[420px] overflow-y-auto p-2.5 flex flex-col gap-1.5">
              {filteredItems.length === 0 ? (
                <div className="py-8 text-center text-sm text-slate-400">
                  No matching 20-ELO tracks, formulas, Shadow Bots, or routes found.
                </div>
              ) : (
                filteredItems.map((item, idx) => (
                  <button
                    key={`${item.kind}-${idx}`}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      router.push(item.href);
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-xl border border-transparent bg-[#090D16]/60 px-3.5 py-2.5 text-left transition-colors hover:border-cyan-500/40 hover:bg-cyan-500/10 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-slate-100">
                        {item.title}
                      </div>
                      <div className="truncate text-xs text-slate-400">{item.subtitle}</div>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-cyan-400 whitespace-nowrap shrink-0">
                      <span>{item.kind}</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
