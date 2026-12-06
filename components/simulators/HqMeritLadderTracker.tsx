'use client';

import React, { useState } from 'react';
import { Crown } from 'lucide-react';
import { HQ_MERIT_LADDER } from '@/data/telemetry-registry';
import { TelemetrySlider } from '@/components/ui/TelemetrySlider';

const TIER_FLOORS = [100, 300, 500, 750, 1000];

export function HqMeritLadderTracker() {
  const [hqElo, setHqElo] = useState(500);

  const activeTierIdx = TIER_FLOORS.reduce(
    (acc, floor, idx) => (hqElo >= floor ? idx : acc),
    0,
  );
  const activeTier = HQ_MERIT_LADDER[activeTierIdx];

  return (
    <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-slate-50/80 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-mono text-xs font-semibold tracking-wider text-[#4F46E5]">
            VISUAL 5-TIER HQ MERIT PROGRESSION TRACKER
          </div>
          <p className="text-xs text-[#475569]">
            HQ Staff Only (No TRK-18 · HQ contributions credit TRK-19 directly) · Non-monotonic:
            system slashes apply for abuse/poor setting; ONLY Prime Sovereign promotes, demotes, or
            expels
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-mono text-xs font-semibold text-[#4F46E5]">
          <Crown className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{activeTier.tier}</span>
        </span>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <TelemetrySlider
          id="hq-elo-tracker"
          label="Simulated Dynamic HQ Merit ELO (Inducted Seed 100 · Non-Monotonic)"
          value={hqElo}
          min={100}
          max={1200}
          maxInput={2000}
          step={25}
          badgeText={activeTier.perk}
          valueAccentClass="text-[#4F46E5]"
          onChange={setHqElo}
        />
      </div>

      {/* Interactive 5-Step Progression Bar (adapts cleanly to vertical timeline <=480px) */}
      <div className="grid grid-cols-5 max-[480px]:grid-cols-1 gap-2.5">
        {HQ_MERIT_LADDER.map((tier, idx) => {
          const unlocked = idx <= activeTierIdx;
          const isCurrent = idx === activeTierIdx;
          return (
            <button
              key={tier.tier}
              type="button"
              onClick={() => setHqElo(TIER_FLOORS[idx])}
              className={`flex flex-col gap-1.5 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                isCurrent
                  ? 'border-[#4F46E5] bg-indigo-50/90 shadow-sm ring-1 ring-indigo-300'
                  : unlocked
                    ? 'border-emerald-300 bg-white'
                    : 'border-slate-200 bg-white/75 opacity-75 hover:opacity-100'
              }`}
            >
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0284C7]">
                {tier.threshold}
              </span>
              <span className="font-display text-xs font-bold text-[#0F172A]">
                {tier.tier}
              </span>
              <span className="font-mono text-[11px] font-semibold text-[#059669]">
                {tier.perk}
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-indigo-200 bg-white px-4 py-3 text-sm text-[#0F172A]">
        <strong className="font-mono text-xs uppercase tracking-wider text-[#4F46E5]">
          {activeTier.tier} Authority:{' '}
        </strong>
        <span className="text-[#475569]">{activeTier.authority}</span>
      </div>
    </div>
  );
}
