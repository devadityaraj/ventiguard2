'use client';

import { CircleCheck, OctagonAlert, TriangleAlert } from 'lucide-react';
import { useTelemetry } from '@/context/TelemetryContext';
import { SEVERITY_TONE, type Incident } from '@/lib/ventiguard';

export function IncidentRibbon() {
  const { state, incidents, actions } = useTelemetry();

  return (
    <section
      aria-label="Priority incidents"
      className="flex shrink-0 gap-3 overflow-x-auto border-b border-white/[0.08] bg-[#070B14] p-3"
    >
      {incidents.map((incident) => (
        <IncidentCard
          key={incident.id}
          incident={incident}
          acknowledged={state.acknowledgedIncidents.includes(incident.id)}
          focused={state.selectedSectorId === incident.sectorId}
          onFocus={() => actions.selectSector(incident.sectorId)}
          onAcknowledge={() => actions.acknowledgeIncident(incident.id)}
        />
      ))}
    </section>
  );
}

function IncidentCard({
  incident,
  acknowledged,
  focused,
  onFocus,
  onAcknowledge,
}: {
  incident: Incident;
  acknowledged: boolean;
  focused: boolean;
  onFocus: () => void;
  onAcknowledge: () => void;
}) {
  const tone = SEVERITY_TONE[incident.severity];
  const Icon =
    incident.severity === 'critical'
      ? OctagonAlert
      : incident.severity === 'warning'
        ? TriangleAlert
        : CircleCheck;

  return (
    <article
      className={`flex w-[320px] shrink-0 flex-col gap-2 rounded-xl border ${tone.border} ${tone.bg} p-3 xl:w-[380px] ${
        acknowledged ? 'opacity-60' : ''
      }`}
    >
      <div className="flex min-w-0 items-start gap-2">
        <Icon className={`mt-0.5 size-4 shrink-0 ${tone.text}`} aria-hidden="true" />
        <div className="min-w-0">
          <p className={`text-[10px] font-semibold tracking-wider ${tone.text}`}>
            {tone.label}
            {acknowledged ? ' • ACKNOWLEDGED' : ''}
          </p>
          <h2 className="truncate text-xs font-semibold text-slate-100">{incident.title}</h2>
        </div>
      </div>
      <p className="line-clamp-2 font-mono text-[11px] leading-snug tabular-nums text-slate-300">
        {incident.metrics.join(' | ')}
      </p>
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onAcknowledge}
          disabled={acknowledged}
          className="rounded-md border border-white/[0.12] px-2.5 py-1 text-[11px] text-slate-200 hover:bg-white/[0.06] disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
        >
          {acknowledged ? 'Acknowledged' : 'Acknowledge'}
        </button>
        <button
          type="button"
          onClick={onFocus}
          aria-pressed={focused}
          className="rounded-md bg-white/[0.08] px-2.5 py-1 text-[11px] text-slate-100 hover:bg-white/[0.14] focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
        >
          Focus Map
        </button>
      </div>
    </article>
  );
}
