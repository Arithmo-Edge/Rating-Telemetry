'use client';

import React from 'react';
import { Copy } from 'lucide-react';
import { useToast } from '@/components/ui/ToastProvider';

interface CopyButtonProps {
  text: string;
  toastLabel?: string;
  label?: string;
  className?: string;
}

export function CopyButton({
  text,
  toastLabel = 'Copied!',
  label = 'Copy Canonical URL',
  className = '',
}: CopyButtonProps) {
  const { copyText } = useToast();

  return (
    <button
      type="button"
      onClick={() => copyText(text, toastLabel)}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-cyan-500/35 bg-cyan-500/10 px-4 text-sm font-medium text-cyan-200 transition-colors hover:border-cyan-400 hover:bg-cyan-500/20 hover:text-white cursor-pointer whitespace-nowrap ${className}`}
    >
      <Copy className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
