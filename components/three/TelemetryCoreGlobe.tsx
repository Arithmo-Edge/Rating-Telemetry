'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { SITE_META, TWENTY_ELO_TRACKS } from '@/data/telemetry-registry';
import type { TelemetryTrack } from '@/types/telemetry';

const TIER_COLOR_HEX: Record<TelemetryTrack['tierAccent'], string> = {
  cyan: '#06B6D4',
  violet: '#8B5CF6',
  emerald: '#10B981',
  amber: '#F59E0B',
};

interface NodePosition {
  track: TelemetryTrack;
  position: [number, number, number];
  color: string;
}

function computeFibonacciSpherePositions(radius: number): NodePosition[] {
  const n = TWENTY_ELO_TRACKS.length;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  return TWENTY_ELO_TRACKS.map((track, idx) => {
    const y = 1 - (idx / (n - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * idx;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    return {
      track,
      position: [x * radius, y * radius, z * radius],
      color: TIER_COLOR_HEX[track.tierAccent],
    };
  });
}

function ConstellationScene({
  isMobile,
  reducedMotion,
  hoveredTrack,
  onHoverTrack,
}: {
  isMobile: boolean;
  reducedMotion: boolean;
  hoveredTrack: TelemetryTrack | null;
  onHoverTrack: (track: TelemetryTrack | null) => void;
}) {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const filamentRefs = useRef<Array<THREE.Mesh | null>>([]);

  const nodePositions = useMemo(() => computeFibonacciSpherePositions(2.15), []);
  const sphereDetail = isMobile ? 1 : 2;
  const ringSegments = isMobile ? 32 : 64;

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.28;
      coreRef.current.rotation.x = Math.sin(t * 0.4) * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.14;
    }
    filamentRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const pulse = 0.85 + 0.25 * Math.sin(t * 2.1 + idx * 0.45);
      mesh.scale.setScalar(pulse);
    });
  });

  return (
    <>
      <ambientLight intensity={0.55} />
      <pointLight position={[5, 5, 5]} intensity={1.4} color="#06B6D4" />
      <pointLight position={[-5, -4, -3]} intensity={0.9} color="#8B5CF6" />

      {/* Translucent Dark Wireframe Geodesic Sphere */}
      <mesh>
        <icosahedronGeometry args={[2.05, sphereDetail]} />
        <meshBasicMaterial
          color="#06B6D4"
          wireframe
          transparent
          opacity={0.14}
        />
      </mesh>

      {/* Inner Equatorial Orbital Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.25, 0]}>
        <torusGeometry args={[2.32, 0.012, 8, ringSegments]} />
        <meshBasicMaterial color="#8B5CF6" transparent opacity={0.35} />
      </mesh>

      {/* Central Core Node (Track #16 Overall All-Rounder) */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.42, 1]} />
        <meshStandardMaterial
          color="#F59E0B"
          emissive="#F59E0B"
          emissiveIntensity={0.65}
          metalness={0.65}
          roughness={0.25}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.56, isMobile ? 12 : 24, isMobile ? 12 : 24]} />
        <meshBasicMaterial color="#06B6D4" wireframe transparent opacity={0.22} />
      </mesh>

      {/* 20 Orbital Track Nodes & Data Filaments */}
      {nodePositions.map(({ track, position, color }, idx) => {
        const isHovered = hoveredTrack?.id === track.id;
        return (
          <group key={track.code}>
            <Line
              points={[[0, 0, 0], position]}
              color={color}
              lineWidth={isHovered ? 1.8 : 0.8}
              transparent
              opacity={isHovered ? 0.78 : 0.24}
            />
            <mesh
              ref={(el) => {
                filamentRefs.current[idx] = el;
              }}
              position={position}
              onPointerOver={(e) => {
                e.stopPropagation();
                onHoverTrack(track);
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                onHoverTrack(null);
                document.body.style.cursor = 'auto';
              }}
            >
              <sphereGeometry args={[isHovered ? 0.13 : 0.088, isMobile ? 10 : 16, isMobile ? 10 : 16]} />
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={isHovered ? 1.5 : 0.85}
                roughness={0.2}
                metalness={0.3}
              />
              {isHovered && (
                <Html
                  distanceFactor={7}
                  position={[0, 0.22, 0]}
                  style={{ pointerEvents: 'none' }}
                >
                  <div className="rounded-lg border border-white/20 bg-[#090D16]/95 px-2.5 py-1.5 font-mono text-[11px] text-white shadow-xl whitespace-nowrap">
                    <span className="font-bold" style={{ color }}>
                      {track.code}
                    </span>
                    <span className="text-slate-300">: {track.name}</span>
                  </div>
                </Html>
              )}
            </mesh>
          </group>
        );
      })}

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.6}
        rotateSpeed={0.65}
      />
    </>
  );
}

export function TelemetryCoreGlobe() {
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hoveredTrack, setHoveredTrack] = useState<TelemetryTrack | null>(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const checkMotion = () => setReducedMotion(motionQuery.matches);

    checkViewport();
    checkMotion();
    window.addEventListener('resize', checkViewport);
    motionQuery.addEventListener('change', checkMotion);

    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      if (!gl) setWebglReady(false);
      else gl.getExtension('WEBGL_lose_context')?.loseContext();
    } catch {
      setWebglReady(false);
    }

    return () => {
      window.removeEventListener('resize', checkViewport);
      motionQuery.removeEventListener('change', checkMotion);
      document.body.style.cursor = 'auto';
    };
  }, []);

  return (
    <div className="relative h-[280px] md:h-[400px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#090D16] shadow-[0_0_40px_rgba(6,182,212,0.08)]">
      {webglReady ? (
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.5, 5.5], fov: 44 }}
          gl={{ antialias: !isMobile, powerPreference: 'high-performance', alpha: true }}
        >
          <ConstellationScene
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            hoveredTrack={hoveredTrack}
            onHoverTrack={setHoveredTrack}
          />
        </Canvas>
      ) : (
        <div className="flex h-full w-full items-center justify-center p-6 text-center font-mono text-xs text-slate-400">
          20-Node Telemetry Constellation · TRK-01 to TRK-20
        </div>
      )}

      {/* Top Legend & Hover Inspection Readout (no backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="rounded-full border border-white/15 bg-[#090D16]/90 px-3 py-1 font-mono text-[11px] text-slate-200">
          {hoveredTrack ? (
            <span>
              <strong style={{ color: TIER_COLOR_HEX[hoveredTrack.tierAccent] }}>
                {hoveredTrack.code}
              </strong>{' '}
              · {hoveredTrack.name} (Seed {hoveredTrack.startSeed})
            </span>
          ) : (
            <span>20-Node ELO Constellation · Drag to Orbit · Hover Nodes</span>
          )}
        </div>
        <div className="hidden sm:flex items-center gap-2.5 rounded-full border border-white/10 bg-[#090D16]/90 px-3 py-1 font-mono text-[10px] text-slate-300">
          <span className="text-cyan-400">● Gen</span>
          <span className="text-violet-400">● Exp</span>
          <span className="text-emerald-400">● Weighted</span>
          <span className="text-amber-400">● Macro</span>
        </div>
      </div>

      {/* Bottom Canonical Hub Single-Line Glass Pill */}
      <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5 flex justify-center">
        <div className="max-w-full truncate rounded-full border border-cyan-500/35 bg-[#090D16]/92 px-3.5 py-1.5 font-mono text-[11px] text-cyan-300 shadow-lg whitespace-nowrap">
          Canonical Hub · {SITE_META.canonicalBase}
        </div>
      </div>
    </div>
  );
}
