'use client';

import React from 'react';
import { Copy } from 'lucide-react';
import { useToast } from '@/components/ui/ToastProvider';

interface FormulaBoxProps {
  formula: string;
  copyText?: string;
  copyLabel?: string;
  accent?: 'cyan' | 'emerald' | 'violet' | 'amber';
  children?: React.ReactNode;
}

const ACCENT_STYLES: Record<NonNullable<FormulaBoxProps['accent']>, string> = {
  cyan: 'border-cyan-500/30 text-cyan-300',
  emerald: 'border-emerald-500/30 text-emerald-300',
  violet: 'border-violet-500/30 text-violet-300',
  amber: 'border-amber-500/30 text-amber-300',
};

export function FormulaBox({
  formula,
  copyText: textToCopy,
  copyLabel = 'Copied formula',
  accent = 'cyan',
  children,
}: FormulaBoxProps) {
  const { copyText } = useToast();

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-[#090D16]/90 px-4 py-3.5 font-mono text-sm leading-relaxed ${ACCENT_STYLES[accent]}`}
    >
      <div className="min-w-0 break-words">{children ?? formula}</div>
      <button
        type="button"
        onClick={() => copyText(textToCopy ?? formula, copyLabel)}
        className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400 hover:bg-cyan-500/20 cursor-pointer whitespace-nowrap shrink-0"
      >
        <Copy className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
        <span>Copy Formula</span>
      </button>
    </div>
  );
}
