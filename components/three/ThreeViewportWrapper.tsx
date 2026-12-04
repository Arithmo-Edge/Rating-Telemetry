'use client';

import dynamic from 'next/dynamic';

export const DynamicTelemetryCoreGlobe = dynamic(
  () =>
    import('@/components/three/TelemetryCoreGlobe').then(
      (mod) => mod.TelemetryCoreGlobe,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[280px] md:h-[400px] w-full items-center justify-center rounded-2xl border border-white/10 bg-[#090D16] font-mono text-xs text-cyan-400">
        Initializing 20-Node ELO Constellation...
      </div>
    ),
  },
);

export const DynamicSubpageMatrixField = dynamic(
  () =>
    import('@/components/three/SubpageMatrixField').then(
      (mod) => mod.SubpageMatrixField,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[280px] md:h-[400px] w-full items-center justify-center rounded-2xl border border-white/10 bg-[#090D16] font-mono text-xs text-cyan-400">
        Initializing Telemetry Lattice...
      </div>
    ),
  },
);
