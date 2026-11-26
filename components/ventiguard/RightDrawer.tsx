'use client';

import type { ReactNode } from 'react';
import { useTelemetry } from '@/context/TelemetryContext';
import {
  FAN_LAYOUT,
  ROLE_LABELS,
  SEVERITY_TONE,
  SECTOR_META,
  type Role,
  type Sector,
} from '@/lib/ventiguard';
import { TrendChart } from './TrendChart';
import { WorkerRoster } from './WorkerRoster';

type DrawerSection = 'gas' | 'trend' | 'fans' | 'roster';

const SECTION_ORDER: Record<Role, DrawerSection[]> = {
  safety: ['gas', 'trend', 'roster', 'fans'],
  ventilation: ['fans', 'gas', 'trend', 'roster'],
  rescue: ['roster', 'gas', 'trend', 'fans'],
};

const SECTION_TITLES: Record<DrawerSection, string> = {
  gas: 'Multi-Gas Readings',
  trend: 'CH₄ vs O₂ Trend (30 ticks)',
  fans: 'Ventilation Fans',
  roster: 'Worker Roster',
};

export function RightDrawer() {
  const { state, rosterWorkers } = useTelemetry();
  const sector = state.sectors[state.selectedSectorId];
  const sections: Record<DrawerSection, ReactNode> = {
    gas: <GasGrid sector={sector} />,
    trend: <TrendChart ch4History={sector.ch4History} o2History={sector.o2History} />,
    fans: <FanList />,
    roster: <WorkerRoster workers={rosterWorkers} sortByDistance={state.role === 'rescue'} />,
  };

  return (
    <aside
      aria-label={`${ROLE_LABELS[state.role]} action drawer`}
      className="flex w-[360px] shrink-0 flex-col overflow-hidden border-l border-white/[0.08] bg-[#0D1424] xl:w-[420px]"
    >
      <SectorHeader sector={sector} />
      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-3">
        {SECTION_ORDER[state.role].map((key, index) => (
          <details
            key={`${state.role}-${key}`}
            open={key === 'fans' || key === 'roster'}
            className={`group rounded-xl border bg-[#070B14]/60 ${
              index === 0 ? 'border-[#06B6D4]/40' : 'border-white/[0.08]'
            }`}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-xl px-3 py-2.5 focus-visible:outline-2 focus-visible:outline-[#06B6D4]">
              <h2 className="text-xs font-semibold text-slate-200">{SECTION_TITLES[key]}</h2>
              <span className="flex items-center gap-2">
                {index === 0 && (
                  <span className="text-[10px] uppercase tracking-wider text-[#06B6D4]">Priority</span>
                )}
                <span aria-hidden="true" className="text-[10px] text-slate-500 transition-transform group-open:rotate-180">
                  ▾
                </span>
              </span>
            </summary>
            <div className="px-3 pb-3">{sections[key]}</div>
          </details>
        ))}
      </div>
    </aside>
  );
}

function SectorHeader({ sector }: { sector: Sector }) {
  const tone = SEVERITY_TONE[sector.severity];
  return (
    <div className="border-b border-white/[0.08] p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-mono text-[11px] tabular-nums text-slate-500">
            {sector.depthM}m • {sector.id}
          </p>
          <h2 className="text-sm font-semibold text-slate-100">{SECTOR_META[sector.id].name}</h2>
        </div>
        <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold tracking-wider ${tone.border} ${tone.bg} ${tone.text}`}>
          {tone.label}
        </span>
      </div>
    </div>
  );
}

function GasGrid({ sector }: { sector: Sector }) {
  const { reading } = sector;
  const metrics = [
    { label: 'CH₄', value: reading.ch4.toFixed(2), unit: '%', alert: reading.ch4 >= 1.25 ? 'critical' : reading.ch4 >= 0.5 ? 'warning' : 'nominal' },
    { label: 'O₂', value: reading.o2.toFixed(1), unit: '%', alert: reading.o2 < 19.5 ? 'critical' : reading.o2 < 20 ? 'warning' : 'nominal' },
    { label: 'CO₂', value: Math.round(reading.co2).toLocaleString('en-US'), unit: 'ppm', alert: reading.co2 >= 2500 ? 'warning' : 'nominal' },
    { label: 'CO', value: reading.co.toFixed(1), unit: 'ppm', alert: 'nominal' },
    { label: 'Airway', value: reading.velocity.toFixed(2), unit: 'm/s', alert: 'nominal' },
    { label: 'Temp', value: reading.tempC.toFixed(1), unit: '°C', alert: 'nominal' },
  ] as const;

  return (
    <dl className="grid grid-cols-3 gap-2">
      {metrics.map((metric) => (
        <div key={metric.label} className="rounded-lg border border-white/[0.08] bg-[#0D1424] p-2">
          <dt className="text-[10px] uppercase tracking-wider text-slate-500">{metric.label}</dt>
          <dd className={`font-mono text-sm tabular-nums ${SEVERITY_TONE[metric.alert].text}`}>
            {metric.value}
            <span className="ml-0.5 text-[10px] text-slate-500">{metric.unit}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function FanList() {
  const { state } = useTelemetry();
  return (
    <ul className="flex flex-col gap-2">
      {FAN_LAYOUT.map((layout) => {
        const fan = state.fans.find((f) => f.id === layout.id);
        const rpm = fan?.rpm ?? 0;
        const percent = Math.min(100, Math.round((rpm / 2850) * 100));
        return (
          <li key={layout.id} className="flex items-center gap-3">
            <span className="w-12 font-mono text-xs text-slate-200">{layout.id}</span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]" role="meter" aria-label={`${layout.id} speed`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
              <div className="h-full rounded-full bg-[#06B6D4] transition-[width] duration-700" style={{ width: `${percent}%` }} />
            </div>
            <span className="w-24 text-right font-mono text-xs tabular-nums text-cyan-300">
              {rpm.toLocaleString('en-US')} RPM
            </span>
            <span className="w-16 text-right text-[10px] text-slate-500">{fan?.locked ? 'LOCKED' : `${percent}%`}</span>
          </li>
        );
      })}
    </ul>
  );
}
