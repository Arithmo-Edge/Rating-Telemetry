'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

export type MatrixAccent = 'cyan' | 'emerald' | 'amber' | 'violet';

const ACCENT_COLORS: Record<MatrixAccent, { primary: string; secondary: string }> = {
  cyan: { primary: '#06B6D4', secondary: '#8B5CF6' },
  emerald: { primary: '#10B981', secondary: '#06B6D4' },
  amber: { primary: '#F59E0B', secondary: '#06B6D4' },
  violet: { primary: '#8B5CF6', secondary: '#06B6D4' },
};

function LatticeWaveScene({
  accent,
  isMobile,
  reducedMotion,
}: {
  accent: MatrixAccent;
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const latticeRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const colors = ACCENT_COLORS[accent];

  const cols = isMobile ? 14 : 24;
  const rows = isMobile ? 10 : 16;
  const totalPoints = cols * rows;

  const { positions, baseCoords } = useMemo(() => {
    const pos = new Float32Array(totalPoints * 3);
    const base: Array<[number, number]> = [];
    let ptr = 0;
    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < rows; iz++) {
        const x = (ix / (cols - 1) - 0.5) * 6.2;
        const z = (iz / (rows - 1) - 0.5) * 4.4;
        pos[ptr] = x;
        pos[ptr + 1] = 0;
        pos[ptr + 2] = z;
        base.push([x, z]);
        ptr += 3;
      }
    }
    return { positions: pos, baseCoords: base };
  }, [cols, rows, totalPoints]);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();

    if (pointsRef.current) {
      const attr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < totalPoints; i++) {
        const [x, z] = baseCoords[i];
        arr[i * 3 + 1] =
          Math.sin(x * 0.9 + t * 1.15) * 0.35 +
          Math.cos(z * 1.1 + t * 0.9) * 0.25;
      }
      attr.needsUpdate = true;
    }

    if (latticeRef.current) {
      latticeRef.current.rotation.y = t * 0.16;
      latticeRef.current.rotation.x = Math.sin(t * 0.25) * 0.12;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.22;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 4, 4]} intensity={1.3} color={colors.primary} />
      <pointLight position={[-4, -3, -2]} intensity={0.8} color={colors.secondary} />

      {/* Algorithmic Particle Wave */}
      <points ref={pointsRef} position={[0, -0.55, 0]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={colors.primary}
          size={isMobile ? 0.08 : 0.065}
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>

      {/* Suspended Polyhedral Data Lattice */}
      <mesh ref={latticeRef} position={[0, 0.35, 0]}>
        <octahedronGeometry args={[1.28, isMobile ? 1 : 2]} />
        <meshBasicMaterial
          color={colors.primary}
          wireframe
          transparent
          opacity={0.28}
        />
      </mesh>

      <mesh ref={ringRef} position={[0, 0.35, 0]} rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[1.75, 0.015, 8, isMobile ? 28 : 56]} />
        <meshBasicMaterial color={colors.secondary} transparent opacity={0.45} />
      </mesh>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.5}
        rotateSpeed={0.6}
      />
    </>
  );
}

export function SubpageMatrixField({
  accent = 'cyan',
  caption,
}: {
  accent?: MatrixAccent;
  caption: string;
}) {
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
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
    };
  }, []);

  const borderColor =
    accent === 'amber'
      ? 'border-amber-500/30'
      : accent === 'violet'
        ? 'border-violet-500/30'
        : accent === 'emerald'
          ? 'border-emerald-500/30'
          : 'border-cyan-500/30';

  return (
    <div
      className={`relative h-[280px] md:h-[400px] w-full overflow-hidden rounded-2xl border ${borderColor} bg-[#090D16]`}
    >
      {webglReady ? (
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 1.8, 4.9], fov: 44 }}
          gl={{ antialias: !isMobile, powerPreference: 'high-performance', alpha: true }}
        >
          <LatticeWaveScene
            accent={accent}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      ) : (
        <div className="flex h-full w-full items-center justify-center p-6 text-center font-mono text-xs text-slate-400">
          {caption}
        </div>
      )}

      <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5 flex justify-center">
        <div className="max-w-full truncate rounded-full border border-white/15 bg-[#090D16]/92 px-3.5 py-1.5 font-mono text-[11px] text-slate-200 whitespace-nowrap">
          {caption}
        </div>
      </div>
    </div>
  );
}
