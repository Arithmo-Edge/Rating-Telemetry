'use client';

import React, { useState } from 'react';
import { Building2, Shield, UserCheck } from 'lucide-react';

function sanitizeSlug(input: string, fallback: string) {
  const cleaned = input
    .trim()
    .toLowerCase()
    .replace(/^@+/, '')
    .replace(/[^a-z0-9-_]/g, '');
  return cleaned || fallback;
}

export function DualHandlePreviewer() {
  const [rawUser, setRawUser] = useState('username');
  const [rawAcademy, setRawAcademy] = useState('academyname');

  const userSlug = sanitizeSlug(rawUser, 'username');
  const academySlug = sanitizeSlug(rawAcademy, 'academyname');

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-cyan-500/25 bg-white/[0.04] p-5 backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-cyan-300">
          <Shield className="h-4 w-4 text-cyan-400" aria-hidden="true" />
          <span>LIVE DUAL-HANDLE IDENTITY GENERATOR</span>
        </div>
        <span className="font-mono text-[11px] text-slate-300">
          Zero Cross-Roster ELO Contamination
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="dh-username" className="font-mono text-[11px] text-slate-300">
            Personal Solver Handle
          </label>
          <input
            id="dh-username"
            type="text"
            value={rawUser}
            onChange={(e) => setRawUser(e.target.value)}
            placeholder="username"
            className="h-10 w-full rounded-lg border border-white/15 bg-[#0B1120] px-3 font-mono text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="dh-academy" className="font-mono text-[11px] text-slate-300">
            Institutional Academy Slug
          </label>
          <input
            id="dh-academy"
            type="text"
            value={rawAcademy}
            onChange={(e) => setRawAcademy(e.target.value)}
            placeholder="academyname"
            className="h-10 w-full rounded-lg border border-white/15 bg-[#0B1120] px-3 font-mono text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Live Side-by-Side Isolated Handle Badges (stacks vertically below 768px) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex items-center justify-between gap-3 rounded-xl border border-cyan-400/35 bg-[#0B1120]/90 p-4">
          <div className="min-w-0">
            <div className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
              INSTITUTIONAL CLASH IDENTITY
            </div>
            <div className="mt-1 truncate font-mono text-base sm:text-lg font-bold text-cyan-300">
              @{userSlug}-{academySlug}
            </div>
          </div>
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/35 bg-cyan-500/15 text-cyan-300">
            <Building2 className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-xl border border-indigo-400/35 bg-[#0B1120]/90 p-4">
          <div className="min-w-0">
            <div className="font-mono text-[10px] uppercase tracking-wider text-indigo-300">
              PERSONAL SOLVER IDENTITY
            </div>
            <div className="mt-1 truncate font-mono text-base sm:text-lg font-bold text-indigo-300">
              @{userSlug}
            </div>
          </div>
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-indigo-400/35 bg-indigo-500/15 text-indigo-300">
            <UserCheck className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </div>
  );
}
