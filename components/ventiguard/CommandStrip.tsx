'use client';

import { ChevronDown, ShieldCheck, Usb } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTelemetry } from '@/context/TelemetryContext';
import { formatClock, REFUGE_CAPACITY } from '@/lib/ventiguard';

interface SerialPortLike {
  open: (options: { baudRate: number }) => Promise<void>;
  close: () => Promise<void>;
  getInfo: () => { usbProductId?: number; usbVendorId?: number };
}

interface SerialApi {
  requestPort: () => Promise<SerialPortLike>;
}

export function CommandStrip() {
  const { state } = useTelemetry();
  const workerCount = state.workers.length;
  const { gridOnline, gridKw, batteryPct, batteryRuntimeH } = state.power;
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePort, setActivePort] = useState<SerialPortLike | null>(null);
  const activePortRef = useRef<SerialPortLike | null>(null);
  const [portLabel, setPortLabel] = useState('');
  const [connectionError, setConnectionError] = useState('');
  const [connecting, setConnecting] = useState(false);

  useEffect(() => {
    return () => {
      if (activePortRef.current) {
        void activePortRef.current.close().catch((error: unknown) => {
          console.error('Unable to close the USB serial port.', error);
        });
      }
    };
  }, []);

  const connectUsb = async () => {
    setConnectionError('');
    const serial = (navigator as Navigator & { serial?: SerialApi }).serial;
    if (!window.isSecureContext || !serial) {
      setConnectionError('USB serial requires a supported browser and a secure connection.');
      return;
    }

    setConnecting(true);
    try {
      const port = await serial.requestPort();
      const { usbVendorId, usbProductId } = port.getInfo();
      if (port !== activePort) {
        await port.open({ baudRate: 115200 });
        if (activePort) {
          try {
            await activePort.close();
          } catch (error) {
            await port.close().catch((closeError: unknown) => {
              console.error('Unable to close the newly selected USB serial port.', closeError);
            });
            throw error;
          }
        }
      }
      activePortRef.current = port;
      const usbId =
        usbVendorId !== undefined && usbProductId !== undefined
          ? `USB ${usbVendorId.toString(16).padStart(4, '0')}:${usbProductId.toString(16).padStart(4, '0')}`
          : 'USB serial';
      setActivePort(port);
      setPortLabel(usbId);
      setMenuOpen(false);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'NotFoundError') {
        return;
      }
      setConnectionError(
        error instanceof Error ? error.message : 'Unable to connect to the selected USB port.',
      );
    } finally {
      setConnecting(false);
    }
  };

  const useSimulator = async () => {
    setConnectionError('');
    if (activePort) {
      try {
        await activePort.close();
      } catch (error) {
        setConnectionError(
          error instanceof Error ? error.message : 'Unable to close the USB serial port.',
        );
        return;
      }
    }
    activePortRef.current = null;
    setActivePort(null);
    setPortLabel('');
    setMenuOpen(false);
  };

  return (
    <header className="flex shrink-0 flex-wrap items-center gap-3 border-b border-white/[0.08] bg-[#0D1424] px-4 py-3">
      <div className="flex shrink-0 items-center gap-2 pr-2">
        <ShieldCheck className="size-5 text-[#06B6D4]" aria-hidden="true" />
        <span className="text-sm font-semibold tracking-wide">VentiGuardAI</span>
      </div>

      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
        <TelemetryPill label="Workers mapped" value={`${workerCount} TRACKED`} />
        <TelemetryPill label="Max depth" value="-520m (3 LEVELS)" />
        <TelemetryPill
          label="Grid power"
          value={gridOnline ? `11.4 kV NOMINAL • ${gridKw.toLocaleString('en-US')} kW` : 'BATTERY BACKUP ONLY'}
          tone={gridOnline ? 'nominal' : 'critical'}
        />
        <TelemetryPill
          label="Battery bank"
          value={`${batteryPct.toFixed(1)}% (${batteryRuntimeH}h)`}
          tone={batteryPct < 40 ? 'critical' : 'nominal'}
        />
        <TelemetryPill label="Refuge" value={`${REFUGE_CAPACITY} cap.`} />
        <time className="px-1 font-mono text-xs tabular-nums text-slate-400" dateTime={state.nowMs ? new Date(state.nowMs).toISOString() : undefined}>
          {state.nowMs ? `${formatClock(state.nowMs, 'UTC')} UTC` : '--:--:-- UTC'}
        </time>
      </div>
      <div className="relative ml-auto shrink-0">
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-8 items-center gap-1.5 rounded-md border border-white/[0.1] bg-white/[0.03] px-2.5 text-xs text-slate-300 transition hover:border-white/20 hover:text-white"
        >
          <span
            className={`size-1.5 rounded-full ${activePort ? 'bg-emerald-400' : 'bg-cyan-400'}`}
            aria-hidden="true"
          />
          <Usb className="size-3.5" aria-hidden="true" />
          <span className="max-w-28 truncate">{activePort ? portLabel : 'Simulator'}</span>
          <ChevronDown className="size-3.5 text-slate-500" aria-hidden="true" />
        </button>
        {menuOpen && (
          <div
            role="menu"
            className="absolute right-0 top-full z-50 mt-2 w-56 rounded-md border border-white/[0.12] bg-[#111A2B] p-1.5 shadow-xl"
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => void useSimulator()}
              className="w-full rounded px-2.5 py-2 text-left text-xs text-slate-200 transition hover:bg-white/[0.06]"
            >
              Use simulator
            </button>
            <button
              type="button"
              role="menuitem"
              disabled={connecting}
              onClick={() => void connectUsb()}
              className="w-full rounded px-2.5 py-2 text-left text-xs text-slate-200 transition hover:bg-white/[0.06] disabled:cursor-wait disabled:opacity-60"
            >
              {connecting ? 'Connecting…' : activePort ? 'Change USB / COM port…' : 'Connect USB / COM port…'}
            </button>
            {connectionError && (
              <p role="status" className="px-2.5 py-2 text-[11px] leading-relaxed text-rose-300">
                {connectionError}
              </p>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

function TelemetryPill({
  label,
  value,
  tone = 'nominal',
}: {
  label: string;
  value: string;
  tone?: 'nominal' | 'critical';
}) {
  return (
    <div className="flex items-center gap-2 whitespace-nowrap rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1">
      <span className="text-[10px] uppercase tracking-wider text-slate-500">{label}</span>
      <span
        className={`font-mono text-xs tabular-nums ${tone === 'critical' ? 'text-[#EF4444]' : 'text-slate-100'}`}
      >
        {value}
      </span>
    </div>
  );
}
