'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useToast } from '@/components/ui/ToastProvider';

interface FormulaBoxProps {
  formula: string;
  copyText?: string;
  copyLabel?: string;
  accent?: 'cyan' | 'emerald' | 'violet' | 'amber';
  children?: React.ReactNode;
}

const ACCENT_STYLES: Record<NonNullable<FormulaBoxProps['accent']>, string> = {
  cyan: 'border-sky-200 bg-sky-50/60 text-[#0F172A] border-l-4 border-l-sky-600',
  emerald: 'border-emerald-200 bg-emerald-50/60 text-[#0F172A] border-l-4 border-l-emerald-600',
  violet: 'border-indigo-200 bg-indigo-50/60 text-[#0F172A] border-l-4 border-l-indigo-600',
  amber: 'border-amber-200 bg-amber-50/60 text-[#0F172A] border-l-4 border-l-amber-600',
};

export function FormulaBox({
  formula,
  copyText: textToCopy,
  copyLabel = 'Copied to clipboard',
  accent = 'cyan',
  children,
}: FormulaBoxProps) {
  const { copyText } = useToast();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    await copyText(textToCopy ?? formula, copyLabel);
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      data-gsap="formula-box"
      className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3.5 font-mono text-sm leading-relaxed shadow-xs ${ACCENT_STYLES[accent]}`}
    >
      <div className="min-w-0 font-semibold break-words">{children ?? formula}</div>
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
          copied
            ? 'border-emerald-300 bg-emerald-100 text-emerald-800'
            : 'border-slate-200 bg-white text-slate-700 shadow-xs hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700'
        }`}
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
        )}
        <span>{copied ? 'Copied' : 'Copy Formula'}</span>
      </button>
    </div>
  );
}
