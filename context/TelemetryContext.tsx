'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';
import {
  TICK_MS,
  createInitialState,
  deriveIncidents,
  formatClock,
  parseWorkerQuery,
  telemetryReducer,
  workerMatchesFilter,
  type Incident,
  type PlaybookAction,
  type Role,
  type Scenario,
  type SectorId,
  type TelemetryState,
  type Worker,
} from '@/lib/ventiguard';

interface TelemetryActions {
  setScenario: (scenario: Scenario) => void;
  setRole: (role: Role) => void;
  selectSector: (sectorId: SectorId) => void;
  applyWorkerQuery: (text: string) => void;
  clearFilter: () => void;
  acknowledgeIncident: (incidentId: number) => void;
  runPlaybook: (action: PlaybookAction) => void;
}

interface TelemetryContextValue {
  state: TelemetryState;
  incidents: Incident[];
  rosterWorkers: Worker[];
  actions: TelemetryActions;
}

const TelemetryContext = createContext<TelemetryContextValue | null>(null);

export function TelemetryProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(telemetryReducer, undefined, createInitialState);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      dispatch({ type: 'tick', nowMs: Date.now() });
    }, TICK_MS);
    return () => window.clearInterval(intervalId);
  }, []);

  const timestamp = useCallback(() => formatClock(Date.now()), []);

  const setScenario = useCallback(
    (scenario: Scenario) => dispatch({ type: 'scenario', scenario, at: timestamp() }),
    [timestamp],
  );
  const setRole = useCallback((role: Role) => dispatch({ type: 'role', role }), []);
  const selectSector = useCallback(
    (sectorId: SectorId) => dispatch({ type: 'select', sectorId }),
    [],
  );
  const applyWorkerQuery = useCallback(
    (text: string) =>
      dispatch({ type: 'filter', filter: parseWorkerQuery(text), at: timestamp() }),
    [timestamp],
  );
  const clearFilter = useCallback(
    () => dispatch({ type: 'filter', filter: null, at: timestamp() }),
    [timestamp],
  );
  const acknowledgeIncident = useCallback(
    (incidentId: number) => dispatch({ type: 'acknowledge', incidentId, at: timestamp() }),
    [timestamp],
  );
  const runPlaybook = useCallback(
    (action: PlaybookAction) => dispatch({ type: 'playbook', action, at: timestamp() }),
    [timestamp],
  );

  const value = useMemo<TelemetryContextValue>(() => {
    const sectorWorkers = state.workers.filter((w) => w.sectorId === state.selectedSectorId);
    const rosterWorkers = state.filter
      ? state.workers.filter((w) => workerMatchesFilter(w, state.filter))
      : sectorWorkers;

    return {
      state,
      incidents: deriveIncidents(state),
      rosterWorkers,
      actions: {
        setScenario,
        setRole,
        selectSector,
        applyWorkerQuery,
        clearFilter,
        acknowledgeIncident,
        runPlaybook,
      },
    };
  }, [
    state,
    setScenario,
    setRole,
    selectSector,
    applyWorkerQuery,
    clearFilter,
    acknowledgeIncident,
    runPlaybook,
  ]);

  return <TelemetryContext.Provider value={value}>{children}</TelemetryContext.Provider>;
}

export function useTelemetry(): TelemetryContextValue {
  const context = useContext(TelemetryContext);
  if (!context) {
    throw new Error('useTelemetry must be used inside TelemetryProvider');
  }
  return context;
}
