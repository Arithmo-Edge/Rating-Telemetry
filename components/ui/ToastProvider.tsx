'use client';

import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { Check } from 'lucide-react';

interface ToastContextValue {
  showToast: (message: string) => void;
  copyText: (text: string, toastMessage?: string) => Promise<void>;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setMessage(msg);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setMessage(null);
    }, 2200);
  }, []);

  const copyText = useCallback(
    async (text: string, toastMessage = 'Copied!') => {
      try {
        if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        } else if (typeof document !== 'undefined') {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          textarea.remove();
        }
        showToast(toastMessage);
      } catch {
        showToast('Clipboard permission unavailable');
      }
    },
    [showToast],
  );

  return (
    <ToastContext.Provider value={{ showToast, copyText }}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[10000] flex items-center gap-2 rounded-full border border-emerald-500/40 bg-[#111827]/95 px-4 py-2 font-mono text-xs font-medium text-emerald-300 shadow-[0_12px_32px_rgba(0,0,0,0.65)] transition-all duration-200 pointer-events-none ${
          message ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
        }`}
      >
        <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
        <span className="whitespace-nowrap">{message ?? ''}</span>
      </div>
    </ToastContext.Provider>
  );
}
