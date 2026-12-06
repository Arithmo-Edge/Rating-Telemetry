'use client';

import React, { useState } from 'react';
import { Activity, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { SITE_META, TWENTY_ELO_TRACKS } from '@/data/telemetry-registry';

export type TelemetryImageKey =
  | 'hero'
  | 'core-arenas'
  | 'expectation'
  | 'championship'
  | 'academy';

const IMAGE_MAP: Record<TelemetryImageKey, { src: string; alt: string }> = {
  hero: {
    src: '/assets/img/telemetry-hero.jpg',
    alt: 'Arithmo-Edge 20-ELO Mathematical Telemetry Network Visualization',
  },
  'core-arenas': {
    src: '/assets/img/core-arenas.jpg',
    alt: 'Core 15 Arenas Polyhedral Geometry Structure',
  },
  expectation: {
    src: '/assets/img/expectation-wave.jpg',
    alt: 'Dynamic System Expectation Algorithmic Light Wave',
  },
  championship: {
    src: '/assets/img/championship-strategy.jpg',
    alt: 'Championship ELO Seed 0 with 500-Baseline Provisional Calibration',
  },
  academy: {
    src: '/assets/img/academy-merit.jpg',
    alt: 'Academy Dual-Layer & Merit Lattice Topology',
  },
};

function GeometricSvgFallback({ variant }: { variant: TelemetryImageKey }) {
  return (
    <svg
      viewBox="0 0 800 450"
      className="h-full w-full object-cover"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`fb-bg-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0B1120" />
          <stop offset="55%" stopColor="#111C35" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill={`url(#fb-bg-${variant})`} />
      <g stroke="rgba(6, 182, 212, 0.22)" strokeWidth="1" fill="none">
        <circle cx="400" cy="225" r="90" />
        <circle cx="400" cy="225" r="155" strokeDasharray="6 6" />
        <circle cx="400" cy="225" r="220" stroke="rgba(79, 70, 229, 0.25)" />
        <path d="M80 225 H720 M400 30 V420 M160 80 L640 370 M640 80 L160 370" />
      </g>
      <g fill="#06B6D4">
        <circle cx="400" cy="225" r="6" />
        <circle cx="490" cy="225" r="4" fill="#4F46E5" />
        <circle cx="310" cy="225" r="4" fill="#10B981" />
        <circle cx="400" cy="135" r="4" fill="#F59E0B" />
      </g>
    </svg>
  );
}

export function SafeTelemetryImage({
  imageKey,
  className = '',
}: {
  imageKey: TelemetryImageKey;
  className?: string;
}) {
  const [errored, setErrored] = useState(false);
  const meta = IMAGE_MAP[imageKey];

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

  if (errored) {
    return <GeometricSvgFallback variant={imageKey} />;
  }

  return (
    <img
      src={`${basePath}${meta.src}`}
      alt={meta.alt}
      onError={() => setErrored(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

/* Home Hero Right Viewport: Cloud-style network visual + Interactive Glassmorphic 20-Track Live Telemetry HUD */
export function TelemetryHeroShowcase() {
  const [selectedId, setSelectedId] = useState<number>(16);
  const activeTrack =
    TWENTY_ELO_TRACKS.find((t) => t.id === selectedId) || TWENTY_ELO_TRACKS[15];

  return (
    <div className="relative flex min-h-[340px] md:min-h-[410px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#0B1120] p-4 sm:p-5 shadow-[0_18px_50px_rgba(2,132,199,0.18)]">
      {/* Background artwork + smooth Navy/Cyan gradient scrim */}
      <div className="absolute inset-0">
        <SafeTelemetryImage imageKey="hero" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/95 via-[#0B1120]/55 to-[#0B1120]/70" />
      </div>

      {/* Top Signal Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-[#0B1120]/85 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-300 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
          <span>20 Active Signals · Deterministic Grid</span>
        </span>
        <span className="rounded-full border border-white/15 bg-[#0B1120]/85 px-3 py-1 font-mono text-[11px] text-slate-300 backdrop-blur-md">
          TRK-01 → TRK-20
        </span>
      </div>

      {/* Floating Interactive Glassmorphic 20-Track Live Telemetry HUD Card */}
      <div className="relative z-10 mt-auto flex flex-col gap-3 rounded-xl border border-white/15 bg-[#0B1120]/82 p-4 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
              LIVE TELEMETRY HUD · {activeTrack.code}
            </div>
            <div className="font-display text-base sm:text-lg font-bold text-white">
              {activeTrack.name}
            </div>
          </div>
          <div className="text-right">
            <div className="font-mono text-[10px] text-slate-400">START SEED</div>
            <div className="font-mono text-2xl font-bold text-cyan-300 tabular-nums">
              {activeTrack.id === 16 ? '240.00' : activeTrack.startSeed}
            </div>
          </div>
        </div>

        {/* Interactive Node Quick-Switchers */}
        <div className="flex flex-wrap items-center gap-1.5">
          {[1, 6, 11, 16, 17, 18, 19, 20].map((id) => {
            const trk = TWENTY_ELO_TRACKS.find((t) => t.id === id);
            if (!trk) return null;
            const active = selectedId === id;
            return (
              <button
                key={trk.code}
                type="button"
                onClick={() => setSelectedId(id)}
                className={`rounded-md border px-2 py-1 font-mono text-[10px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-cyan-400 bg-cyan-500/25 text-white'
                    : 'border-white/15 bg-white/5 text-slate-300 hover:border-cyan-400/50 hover:text-white'
                }`}
              >
                {trk.code}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5 font-mono text-[11px] text-slate-300">
          <span className="truncate">{activeTrack.domain}</span>
          <span className="truncate text-cyan-300">{SITE_META.canonicalBase}</span>
        </div>
      </div>
    </div>
  );
}

/* Subpage Hero Showcase replacing stuck 3D matrix loader on Routes 02-06 */
export function SubpageHeroShowcase({
  imageKey,
  badge,
  title,
  metricValue,
  metricLabel,
  caption,
}: {
  imageKey: TelemetryImageKey;
  badge: string;
  title: string;
  metricValue: string;
  metricLabel: string;
  caption: string;
}) {
  return (
    <div className="relative flex min-h-[290px] md:min-h-[370px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#0B1120] p-4 sm:p-5 shadow-[0_18px_50px_rgba(2,132,199,0.16)]">
      <div className="absolute inset-0">
        <SafeTelemetryImage imageKey={imageKey} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/95 via-[#0B1120]/50 to-[#0B1120]/65" />
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-[#0B1120]/85 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-300 backdrop-blur-md">
          <Activity className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          <span>{badge}</span>
        </span>
      </div>

      <div className="relative z-10 mt-auto flex flex-col gap-2.5 rounded-xl border border-white/15 bg-[#0B1120]/82 p-4 backdrop-blur-md">
        <div className="flex items-end justify-between gap-3">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
              {metricLabel}
            </div>
            <div className="font-display text-base font-bold text-white">{title}</div>
          </div>
          <div
            data-gsap={/^\d/.test(metricValue) && !metricValue.includes('/') && !metricValue.includes('→') ? 'counter' : undefined}
            data-target={parseFloat(metricValue) || undefined}
            data-decimals={metricValue.includes('.') ? '1' : '0'}
            data-suffix={metricValue.replace(/^[\d.]+/, '')}
            data-final={metricValue}
            className="font-mono text-2xl font-bold text-cyan-300 tabular-nums whitespace-nowrap"
          >
            {metricValue}
          </div>
        </div>
        <div className="border-t border-white/10 pt-2 font-mono text-[11px] text-slate-300">
          {caption}
        </div>
      </div>
    </div>
  );
}

/* Crisp Visual Banner Card for Major Section Headers */
export function TelemetrySectionBanner({
  imageKey,
  eyebrow,
  caption,
}: {
  imageKey: TelemetryImageKey;
  eyebrow: string;
  caption: string;
}) {
  return (
    <div className="relative flex h-28 sm:h-32 w-full items-end overflow-hidden rounded-xl border border-slate-800/80 bg-[#0B1120] p-4 shadow-sm">
      <div className="absolute inset-0 overflow-hidden">
        <div data-gsap="parallax-banner" className="absolute -inset-y-3 inset-x-0">
          <SafeTelemetryImage imageKey={imageKey} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1120]/92 via-[#0B1120]/70 to-sky-950/50" />
      </div>
      <div className="relative z-10 flex w-full flex-wrap items-center justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-400">
            {eyebrow}
          </span>
          <span className="font-display text-sm sm:text-base font-semibold text-white">
            {caption}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-[#0B1120]/80 px-3 py-1 font-mono text-[11px] text-cyan-300">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          <span>Deterministic Spec</span>
        </span>
      </div>
    </div>
  );
}

/* Bespoke Card Sparkline / Geometric Emblem Visual so no card is plain text alone */
export function CardSparkVisual({
  variant = 'spark',
  accent = 'cyan',
}: {
  variant?: 'spark' | 'orbit' | 'shield' | 'layers';
  accent?: 'cyan' | 'indigo' | 'emerald' | 'amber';
}) {
  const strokeColor =
    accent === 'indigo'
      ? '#4F46E5'
      : accent === 'emerald'
        ? '#059669'
        : accent === 'amber'
          ? '#D97706'
          : '#0284C7';

  if (variant === 'orbit') {
    return (
      <svg viewBox="0 0 64 28" className="h-7 w-16 shrink-0" aria-hidden="true">
        <ellipse cx="32" cy="14" rx="26" ry="9" fill="none" stroke={strokeColor} strokeOpacity="0.35" strokeWidth="1.4" />
        <ellipse cx="32" cy="14" rx="14" ry="9" transform="rotate(28 32 14)" fill="none" stroke={strokeColor} strokeOpacity="0.65" strokeWidth="1.4" />
        <circle cx="32" cy="14" r="3.5" fill={strokeColor} />
        <circle cx="52" cy="10" r="2" fill={strokeColor} />
      </svg>
    );
  }

  if (variant === 'shield') {
    return (
      <span
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border"
        style={{ borderColor: `${strokeColor}40`, backgroundColor: `${strokeColor}12`, color: strokeColor }}
      >
        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
      </span>
    );
  }

  if (variant === 'layers') {
    return (
      <span
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border"
        style={{ borderColor: `${strokeColor}40`, backgroundColor: `${strokeColor}12`, color: strokeColor }}
      >
        <Layers className="h-4 w-4" aria-hidden="true" />
      </span>
    );
  }

  return (
    <svg viewBox="0 0 72 28" className="h-7 w-[72px] shrink-0" aria-hidden="true">
      <polyline
        fill="none"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points="4,22 16,18 28,20 40,11 52,13 68,5"
      />
      <circle cx="68" cy="5" r="3" fill={strokeColor} />
    </svg>
  );
}
