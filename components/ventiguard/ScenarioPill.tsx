'use client';

import { Activity, BatteryCharging, Flame } from 'lucide-react';
import { useTelemetry } from '@/context/TelemetryContext';
import { SCENARIO_LABELS, type Scenario } from '@/lib/ventiguard';

const SCENARIO_ICONS: Record<Scenario, typeof Activity> = {
  normal: Activity,
  methane: Flame,
  outage: BatteryCharging,
};

const SCENARIOS: Scenario[] = ['normal', 'methane', 'outage'];

export function ScenarioPill() {
  const { state, actions } = useTelemetry();

  return (
    <div
      role="group"
      aria-label="Simulation controls"
      className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/[0.08] bg-[#0D1424]/95 p-1.5 shadow-lg shadow-black/40 backdrop-blur"
    >
      <span className="px-2 text-[10px] uppercase tracking-wider text-slate-500">Simulate</span>
      {SCENARIOS.map((scenario) => {
        const Icon = SCENARIO_ICONS[scenario];
        const active = state.scenario === scenario;
        return (
          <button
            key={scenario}
            type="button"
            aria-pressed={active}
            onClick={() => actions.setScenario(scenario)}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#06B6D4] ${
              active
                ? scenario === 'methane'
                  ? 'bg-[#EF4444]/20 text-[#EF4444]'
                  : scenario === 'outage'
                    ? 'bg-[#F59E0B]/20 text-[#F59E0B]'
                    : 'bg-[#10B981]/20 text-[#10B981]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Icon className="size-3.5" aria-hidden="true" />
            {SCENARIO_LABELS[scenario]}
          </button>
        );
      })}
    </div>
  );
}
