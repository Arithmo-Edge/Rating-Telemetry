'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowUp,
  Award,
  Check,
  Code2,
  Compass,
  Copy,
  Crown,
  ExternalLink,
  Home,
  Layers,
  ShieldCheck,
  Trophy,
  Users,
} from 'lucide-react';
import { ROUTES, SITE_META } from '@/data/telemetry-registry';
import type { RouteId } from '@/types/telemetry';
import { BrandEmblem } from '@/components/ui/BrandEmblem';
import { useToast } from '@/components/ui/ToastProvider';

function normalizePath(pathname: string) {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

function getRouteIcon(id: RouteId) {
  switch (id) {
    case 'home':
      return Home;
    case 'core-arenas':
      return Layers;
    case 'all-rounder':
      return Trophy;
    case 'championship-elo':
      return Award;
    case 'academy-elo':
      return Users;
    case 'merit-elo':
      return ShieldCheck;
    case 'tiers-and-ranks':
      return Crown;
    default:
      return Compass;
  }
}

export function Footer() {
  const pathname = usePathname();
  const { copyText } = useToast();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const normalizedPath = normalizePath(pathname || '/');
  const activeRoute =
    ROUTES.find((r) => normalizePath(r.href) === normalizedPath) || ROUTES[0];

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyCanonical = async () => {
    await copyText(`${SITE_META.canonicalBase}${activeRoute.path}`, 'Copied to clipboard');
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  return (
    <>
      <footer className="border-t border-slate-800 bg-[#0B1120] px-4 sm:px-6 py-12">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-8 text-center">
          {/* Top Centered Branding */}
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center justify-center gap-3">
              <BrandEmblem className="h-9 w-9" />
              <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-white">
                {SITE_META.hubTitle}
              </span>
            </div>
            <p className="text-sm text-slate-300">
              Deterministic 20-Track ELO Architecture • Powered by {SITE_META.poweredBy}
            </p>
            <p className="text-xs text-slate-400">
              Co-Founded by Rayaan Tasnim (@rayaantasnim) &amp; Jalees Habib (@jaleeshabib) · Canonical Hub:{' '}
              <a
                href={SITE_META.canonicalBase}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-cyan-400 hover:underline"
              >
                {SITE_META.canonicalBase}
              </a>
            </p>
          </div>

          {/* Pill-Shaped Route Navigation Bar */}
          <nav
            aria-label="Footer Route Navigation"
            className="grid w-full max-w-5xl grid-cols-2 max-[480px]:grid-cols-1 md:flex md:flex-wrap md:items-center md:justify-center gap-2.5"
          >
            {ROUTES.map((route) => {
              const Icon = getRouteIcon(route.id);
              const isActive = normalizePath(route.href) === normalizedPath;
              return (
                <Link
                  key={route.id}
                  href={route.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'border-cyan-500/60 bg-cyan-500/15 text-cyan-300'
                      : 'border-white/10 bg-[#111827] text-slate-300 hover:border-cyan-500/40 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{route.label}</span>
                </Link>
              );
            })}

            <button
              type="button"
              onClick={handleCopyCanonical}
              className={`inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                copiedUrl
                  ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                  : 'border-white/10 bg-[#111827] text-cyan-300 hover:border-cyan-500/50 hover:bg-cyan-500/10'
              }`}
            >
              {copiedUrl ? (
                <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{copiedUrl ? 'Copied!' : 'Copy Canonical URL'}</span>
            </button>

            <a
              href={SITE_META.sourceRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-[#111827] px-4 py-2 text-xs font-medium text-violet-300 transition-colors hover:border-violet-500/50 hover:bg-violet-500/10 whitespace-nowrap"
            >
              <Code2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>GitHub Source ↗</span>
            </a>
          </nav>

          {/* Sister Portals Row */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
            {SITE_META.sisterPortals.map((portal) => (
              <a
                key={portal.name}
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors whitespace-nowrap"
              >
                <span>{portal.name}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ))}
          </div>

          {/* Gradient Divider */}
          <div className="h-px w-full max-w-4xl bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          {/* Bottom Copyright & Version Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-xs text-slate-400">
            <span>© 2026 Olympiad Edge. Zero Pay-to-Win Deterministic ELO Standard.</span>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-[#111827] px-3 py-1 font-mono text-[11px] text-emerald-400 whitespace-nowrap">
              Canonical v2.0 • V1.0 Launch Dec 16, 2026
            </span>
          </div>
        </div>
      </footer>

      {/* Floating Back-to-Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className={`fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cyan-500/40 bg-[#111827]/95 text-cyan-300 shadow-[0_8px_24px_rgba(0,0,0,0.6)] transition-all duration-200 hover:border-cyan-400 hover:bg-cyan-500/15 hover:text-white cursor-pointer ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </button>
    </>
  );
}
