'use client';

import { Terminal } from 'lucide-react';
import { useTelemetry } from '@/context/TelemetryContext';
import { SEVERITY_TONE, type LogTone } from '@/lib/ventiguard';

const LOG_TONE_CLASS: Record<LogTone, string> = {
  info: 'text-slate-400',
  nominal: SEVERITY_TONE.nominal.text,
  warning: SEVERITY_TONE.warning.text,
  critical: SEVERITY_TONE.critical.text,
};

export function MapConsole() {
  const { state } = useTelemetry();
  const entries = [...state.log].slice(0, 8).reverse();

  return (
    <section aria-label="Live event console" className="flex h-36 shrink-0 flex-col border-t border-white/[0.1] bg-[#080D17]">
      <header className="flex h-9 shrink-0 items-center justify-between border-b border-white/[0.08] px-4">
        <h2 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
          <Terminal className="size-3.5 text-[#06B6D4]" aria-hidden="true" />
          Event console
        </h2>
        <span className="font-mono text-[10px] text-slate-500">SIMULATION OUTPUT · {state.log.length} EVENTS</span>
      </header>
      <ol role="log" aria-live="polite" className="min-h-0 flex-1 space-y-1 overflow-y-auto px-4 py-2 font-mono text-[11px] leading-4">
        {entries.map((entry) => (
          <li key={entry.id} className="flex min-w-0 gap-3">
            <time className="shrink-0 text-slate-500">{entry.time}</time>
            <span className={`min-w-0 break-words ${LOG_TONE_CLASS[entry.tone]}`}>{entry.text}</span>
          </li>
        ))}
        {entries.length === 0 && <li className="text-slate-500">Waiting for system events…</li>}
      </ol>
    </section>
  );
}
