'use client';

import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

interface TelemetrySliderProps {
  id: string;
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  maxInput?: number;
  onChange: (value: number) => void;
  valueAccentClass?: string;
  badgeText?: string;
}

export function TelemetrySlider({
  id,
  label,
  value,
  min = 0,
  max = 1500,
  step = 10,
  maxInput = 10000,
  onChange,
  valueAccentClass = 'text-sky-700',
  badgeText,
}: TelemetrySliderProps) {
  const [dragging, setDragging] = useState(false);

  const clampedForRange = Math.min(max, Math.max(min, value));
  const pct = max > min ? ((clampedForRange - min) / (max - min)) * 100 : 0;

  const handleStep = (delta: number) => {
    const next = Math.min(maxInput, Math.max(min, value + delta));
    onChange(next);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
        <label htmlFor={`${id}-input`} className="font-semibold text-[#0F172A]">
          {label}
        </label>
        {badgeText && (
          <span className={`font-mono text-xs font-semibold tabular-nums ${valueAccentClass}`}>
            {badgeText}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2.5">
        {/* Range track with floating live tooltip above thumb */}
        <div className="relative flex-1 py-2">
          {dragging && (
            <div
              className="pointer-events-none absolute -top-7 -translate-x-1/2 rounded-md border border-sky-500/40 bg-[#0B1120] px-2 py-0.5 font-mono text-[11px] font-bold text-cyan-300 shadow-lg tabular-nums whitespace-nowrap z-10"
              style={{ left: `calc(${pct}% + ${9 - pct * 0.18}px)` }}
            >
              {value}
            </div>
          )}
          <input
            id={id}
            type="range"
            min={min}
            max={max}
            step={step}
            value={clampedForRange}
            onPointerDown={() => setDragging(true)}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
            onBlur={() => setDragging(false)}
            onFocus={() => setDragging(true)}
            onChange={(e) => onChange(Number(e.target.value))}
            aria-label={label}
            className="telemetry-range"
          />
        </div>

        {/* Mobile <= 600px stepper -10 */}
        <button
          type="button"
          onClick={() => handleStep(-step)}
          aria-label={`Decrease ${label} by ${step}`}
          className="mobile-stepper-btn hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400 hover:text-sky-700 cursor-pointer"
        >
          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        {/* Direct Keyboard Numeric Readout / Input */}
        <input
          id={`${id}-input`}
          type="number"
          min={min}
          max={maxInput}
          step={1}
          value={value}
          onChange={(e) => {
            const raw = e.target.value === '' ? min : Number(e.target.value);
            onChange(Math.min(maxInput, Math.max(min, Number.isNaN(raw) ? min : raw)));
          }}
          aria-label={`${label} numeric value`}
          className={`h-9 w-[82px] shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-right font-mono text-xs sm:text-sm font-bold tabular-nums transition-colors hover:border-sky-400 focus:border-sky-600 focus:bg-white focus:outline-none ${valueAccentClass}`}
        />

        {/* Mobile <= 600px stepper +10 */}
        <button
          type="button"
          onClick={() => handleStep(step)}
          aria-label={`Increase ${label} by ${step}`}
          className="mobile-stepper-btn hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400 hover:text-sky-700 cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
