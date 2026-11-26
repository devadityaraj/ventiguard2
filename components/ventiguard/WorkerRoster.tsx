'use client';

import { useTelemetry } from '@/context/TelemetryContext';
import { SECTOR_META, type MotionState, type Worker } from '@/lib/ventiguard';

const MOTION_BADGE: Record<MotionState, string> = {
  Moving: 'border-[#10B981]/40 text-[#10B981]',
  Stationary: 'border-slate-500/40 text-slate-300',
  Evacuating: 'border-[#F59E0B]/50 text-[#F59E0B]',
};

export function WorkerRoster({
  workers,
  sortByDistance,
}: {
  workers: Worker[];
  sortByDistance: boolean;
}) {
  const { state, actions } = useTelemetry();
  const sorted = [...workers].sort((a, b) =>
    sortByDistance ? a.distanceToRefugeM - b.distanceToRefugeM : a.id.localeCompare(b.id),
  );

  return (
    <div className="flex flex-col gap-2">
      {state.filter && (
        <div className="flex items-center justify-between rounded-md bg-[#06B6D4]/10 px-2 py-1 text-[11px] text-[#06B6D4]">
          <span className="truncate">Filter: {state.filter.label}</span>
          <button
            type="button"
            onClick={actions.clearFilter}
            className="ml-2 shrink-0 underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
          >
            Clear
          </button>
        </div>
      )}
      {sorted.length === 0 && (
        <p className="py-3 text-center text-xs text-slate-500">No tracked workers match this view.</p>
      )}
      <ul className="flex flex-col gap-1.5">
        {sorted.map((worker) => (
          <li key={worker.id}>
            <button
              type="button"
              onClick={() => actions.selectSector(worker.sectorId)}
              className="grid w-full grid-cols-[1fr_auto] items-center gap-2 rounded-lg border border-white/[0.06] bg-[#0D1424] px-2.5 py-2 text-left hover:border-white/[0.16] focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
            >
              <span className="min-w-0">
                <span className="block truncate text-xs font-medium text-slate-100">
                  {worker.name} <span className="font-mono text-[10px] text-slate-500">{worker.id}</span>
                </span>
                <span className="block truncate text-[10px] text-slate-500">
                  {worker.role} • {SECTOR_META[worker.sectorId].depthM}m
                </span>
              </span>
              <span className="flex flex-col items-end gap-1">
                <span className={`rounded border px-1.5 py-0.5 text-[10px] ${MOTION_BADGE[worker.motion]}`}>
                  {worker.motion}
                </span>
                <span className="font-mono text-[10px] tabular-nums text-slate-400">
                  {worker.heartRate} bpm • {worker.distanceToRefugeM} m
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
