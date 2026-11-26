'use client';

import type { KeyboardEvent } from 'react';
import { useTelemetry } from '@/context/TelemetryContext';
import {
  FAN_LAYOUT,
  REFUGE_POSITION,
  SECTOR_IDS,
  SECTOR_META,
  SEVERITY_TONE,
  type MotionState,
  type SectorId,
  type Worker,
} from '@/lib/ventiguard';
import { MapConsole } from './MapConsole';
import { ScenarioPill } from './ScenarioPill';

const VIEW_WIDTH = 1000;
const VIEW_HEIGHT = 560;
const SHAFT_INTAKE_X = 180;
const SHAFT_EXHAUST_X = 860;
const LEVEL_Y = { 'L1-INTAKE': 150, 'L2-NORTH': 270, 'L3-4B': 390 } as const;

const MOTION_COLOR: Record<MotionState, string> = {
  Moving: '#10B981',
  Stationary: '#94A3B8',
  Evacuating: '#F59E0B',
};

const LEGEND: Array<{ label: string; color: string }> = [
  { label: 'Moving', color: MOTION_COLOR.Moving },
  { label: 'Stationary', color: MOTION_COLOR.Stationary },
  { label: 'Evacuating', color: MOTION_COLOR.Evacuating },
];

const activateOnKey =
  (action: () => void) => (event: KeyboardEvent<SVGGElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      action();
    }
  };

export function MineMap() {
  const { state, actions } = useTelemetry();

  return (
    <section
      aria-label="Underground mine topology"
      className="relative flex min-w-0 flex-1 flex-col overflow-hidden bg-[#070B14]"
    >
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-slate-100">Mine topology</h2>
          <p className="text-[11px] text-slate-500">Plan view · 3 levels · select a sector or worker for details</p>
        </div>
      </header>

      <div className="relative min-h-0 flex-1">
        <svg
          viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
          preserveAspectRatio="xMidYMid meet"
          className="size-full transition-[view-box] duration-500"
          role="img"
          aria-label={`Schematic of mine levels, fans and workers. Focused on ${SECTOR_META[state.selectedSectorId].name}.`}
        >
          <defs>
            <marker id="airflow-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0 0 L10 5 L0 10 z" fill="#06B6D4" />
            </marker>
            <radialGradient id="breach-glow">
              <stop offset="0%" stopColor="#EF4444" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect x="0" y="0" width={VIEW_WIDTH} height="30" fill="#0D1424" />
          <text x="20" y="20" className="fill-slate-500 font-mono text-[11px]">SURFACE • 0m</text>

          <line x1={SHAFT_INTAKE_X} y1="30" x2={SHAFT_INTAKE_X} y2="480" stroke="#06B6D4" strokeOpacity="0.5" strokeWidth="3" strokeDasharray="6 10" markerEnd="url(#airflow-arrow)">
            <animate attributeName="stroke-dashoffset" from="32" to="0" dur="1.2s" repeatCount="indefinite" />
          </line>
          <line x1={SHAFT_EXHAUST_X} y1="480" x2={SHAFT_EXHAUST_X} y2="30" stroke="#06B6D4" strokeOpacity="0.5" strokeWidth="3" strokeDasharray="6 10" markerEnd="url(#airflow-arrow)">
            <animate attributeName="stroke-dashoffset" from="32" to="0" dur="1.2s" repeatCount="indefinite" />
          </line>
          <text x={SHAFT_INTAKE_X + 12} y="58" className="fill-slate-400 text-[12px]">Shaft 1 Intake</text>
          <text x={SHAFT_EXHAUST_X + 12} y="58" className="fill-slate-400 text-[12px]">Shaft 3 Exhaust</text>

          {(Object.keys(LEVEL_Y) as Array<keyof typeof LEVEL_Y>).map((levelId) => (
            <g key={levelId}>
              <line x1={SHAFT_INTAKE_X} y1={LEVEL_Y[levelId]} x2={SHAFT_EXHAUST_X} y2={LEVEL_Y[levelId]} stroke="#1E293B" strokeWidth="10" strokeLinecap="round" />
              <line x1={SHAFT_INTAKE_X} y1={LEVEL_Y[levelId]} x2={SHAFT_EXHAUST_X} y2={LEVEL_Y[levelId]} stroke="#06B6D4" strokeOpacity="0.18" strokeWidth="2" strokeDasharray="4 14" markerEnd="url(#airflow-arrow)">
                <animate attributeName="stroke-dashoffset" from="18" to="0" dur="1.6s" repeatCount="indefinite" />
              </line>
              <text x={SHAFT_INTAKE_X - 150} y={LEVEL_Y[levelId] + 4} className="fill-slate-400 font-mono text-[10px]">
                {`LEVEL ${levelId === 'L1-INTAKE' ? '1' : levelId === 'L2-NORTH' ? '2' : '3'} · ${SECTOR_META[levelId].depthM}m`}
              </text>
            </g>
          ))}

          {state.sectors['L3-4B'].severity !== 'nominal' && (
            <g aria-label={`Sector 4B ${state.sectors['L3-4B'].severity} gas alert`}>
              <circle cx={SECTOR_META['L3-4B'].position.x} cy={SECTOR_META['L3-4B'].position.y} r="110" fill="url(#breach-glow)" />
              <circle
                cx={SECTOR_META['L3-4B'].position.x}
                cy={SECTOR_META['L3-4B'].position.y}
                r="70"
                fill={SEVERITY_TONE[state.sectors['L3-4B'].severity].hex}
                fillOpacity="0.1"
                stroke={SEVERITY_TONE[state.sectors['L3-4B'].severity].hex}
                strokeDasharray="4 6"
                strokeOpacity="0.6"
              />
            </g>
          )}

          {FAN_LAYOUT.map((layout) => {
            const fan = state.fans.find((f) => f.id === layout.id);
            const running = (fan?.rpm ?? 0) > 1000;
            return (
              <g key={layout.id} aria-label={`${layout.id} ${fan?.rpm ?? 0} RPM`}>
                <circle cx={layout.position.x} cy={layout.position.y} r="14" fill="#0D1424" stroke={fan?.locked ? '#F59E0B' : '#06B6D4'} strokeOpacity={running ? 0.9 : 0.3} strokeWidth="2" />
                <text x={layout.position.x} y={layout.position.y + 4} textAnchor="middle" className="fill-slate-100 font-mono text-[8px]">FAN</text>
                <text x={layout.position.x} y={layout.position.y - 23} textAnchor="middle" className="fill-cyan-300 font-mono text-[9px] tabular-nums">
                  {fan ? `${layout.id} · ${fan.rpm.toLocaleString('en-US')}` : layout.id}
                </text>
                <text x={layout.position.x} y={layout.position.y + 25} textAnchor="middle" className="fill-slate-500 font-mono text-[8px]">
                  {SECTOR_META[layout.sectorId].depthM}m
                </text>
              </g>
            );
          })}

          <g aria-hidden="true">
            <rect x={REFUGE_POSITION.x - 22} y={REFUGE_POSITION.y - 62} width="44" height="20" rx="4" fill="#0D1424" stroke="#10B981" strokeWidth="1.5" />
            <text x={REFUGE_POSITION.x} y={REFUGE_POSITION.y - 48} textAnchor="middle" className="fill-emerald-400 font-mono text-[10px]">RC-4</text>
          </g>

          {SECTOR_IDS.map((sectorId) => (
            <SectorNode
              key={sectorId}
              sectorId={sectorId}
              selected={state.selectedSectorId === sectorId}
              severityHex={SEVERITY_TONE[state.sectors[sectorId].severity].hex}
              onSelect={() => actions.selectSector(sectorId)}
            />
          ))}

          {state.workers.map((worker) => (
            <WorkerDot
              key={worker.id}
              worker={worker}
              showPath={worker.motion === 'Evacuating'}
              onSelect={() => actions.selectSector(worker.sectorId)}
            />
          ))}
        </svg>

        <div className="absolute bottom-16 right-4 rounded-lg border border-white/[0.08] bg-[#0D1424]/95 p-2.5">
          <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-wider text-slate-500">Map key</p>
          <ul aria-label="Map symbols" className="flex flex-col gap-1.5">
            <li className="flex items-center gap-2 text-[10px] text-slate-400"><span className="size-2.5 rounded-full border-2 border-cyan-400" aria-hidden="true" />Ventilation fan</li>
            {LEGEND.map((item) => (
              <li key={item.label} className="flex items-center gap-2 text-[10px] text-slate-400">
                <span className="size-2 rounded-full" style={{ backgroundColor: item.color }} aria-hidden="true" />
                Worker · {item.label}
              </li>
            ))}
            <li className="flex items-center gap-2 text-[10px] text-slate-400"><span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />Sector / refuge</li>
          </ul>
        </div>

        <ScenarioPill />
      </div>
      <MapConsole />
    </section>
  );
}

function SectorNode({
  sectorId,
  selected,
  severityHex,
  onSelect,
}: {
  sectorId: SectorId;
  selected: boolean;
  severityHex: string;
  onSelect: () => void;
}) {
  const { x, y } = SECTOR_META[sectorId].position;
  const label = sectorId === 'L3-4C' ? 'Refuge / 4C' : sectorId.replace('L3-', 'Sector ').replace('L2-', 'L2 ').replace('L1-', 'L1 ');
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`Select ${SECTOR_META[sectorId].name}`}
      aria-pressed={selected}
      onClick={onSelect}
      onKeyDown={activateOnKey(onSelect)}
      className="cursor-pointer focus-visible:outline-none"
    >
      {selected && <circle cx={x} cy={y} r="18" fill="none" stroke="#06B6D4" strokeWidth="2" />}
      <circle cx={x} cy={y} r="9" fill={severityHex} />
      <text x={x} y={y - 16} textAnchor="middle" className="fill-slate-300 font-mono text-[11px]">{label}</text>
    </g>
  );
}

function WorkerDot({
  worker,
  showPath,
  onSelect,
}: {
  worker: Worker;
  showPath: boolean;
  onSelect: () => void;
}) {
  const color = MOTION_COLOR[worker.motion];
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`${worker.id} ${worker.name}, ${worker.motion}, ${worker.heartRate} bpm, ${worker.distanceToRefugeM} metres to refuge`}
      onClick={onSelect}
      onKeyDown={activateOnKey(onSelect)}
      className="cursor-pointer focus-visible:outline-none"
    >
      {showPath && (
        <line x1={worker.position.x} y1={worker.position.y} x2={REFUGE_POSITION.x} y2={REFUGE_POSITION.y} stroke="#10B981" strokeWidth="2" strokeDasharray="4 6" />
      )}
      <circle cx={worker.position.x} cy={worker.position.y} r="6" fill={color} />
      <circle cx={worker.position.x} cy={worker.position.y} r="6" fill="none" stroke={color} strokeWidth="1.5">
        <animate attributeName="r" values="6;14;6" dur={worker.motion === 'Evacuating' ? '1s' : '2.4s'} repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.8;0;0.8" dur={worker.motion === 'Evacuating' ? '1s' : '2.4s'} repeatCount="indefinite" />
      </circle>
    </g>
  );
}
