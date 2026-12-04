'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useToast } from '@/components/ui/ToastProvider';

interface CopyButtonProps {
  text: string;
  toastLabel?: string;
  label?: string;
  className?: string;
}

export function CopyButton({
  text,
  toastLabel = 'Copied to clipboard',
  label = 'Copy Canonical URL',
  className = '',
}: CopyButtonProps) {
  const { copyText } = useToast();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    await copyText(text, toastLabel);
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
        copied
          ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
          : 'border-cyan-500/35 bg-cyan-500/10 text-cyan-200 hover:border-cyan-400 hover:bg-cyan-500/20 hover:text-white'
      } ${className}`}
    >
      {copied ? (
        <Check className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
      )}
      <span>{copied ? 'Copied' : label}</span>
    </button>
  );
}
