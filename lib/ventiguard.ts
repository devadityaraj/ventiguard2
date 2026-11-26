export type SectorId = 'L1-INTAKE' | 'L2-NORTH' | 'L3-4B' | 'L3-4C';
export type Severity = 'nominal' | 'warning' | 'critical';
export type Role = 'safety' | 'ventilation' | 'rescue';
export type Scenario = 'normal' | 'methane' | 'outage';
export type MotionState = 'Moving' | 'Stationary' | 'Evacuating';
export type PlaybookAction = 'strobes' | 'lockFan' | 'dispatchRescue';
export type LogTone = Severity | 'info';

export interface Point {
  x: number;
  y: number;
}

export interface GasReading {
  ch4: number;
  o2: number;
  co2: number;
  co: number;
  velocity: number;
  tempC: number;
}

export interface Sector {
  id: SectorId;
  name: string;
  depthM: number;
  reading: GasReading;
  ch4History: number[];
  o2History: number[];
  severity: Severity;
}

export interface Fan {
  id: string;
  sectorId: SectorId;
  position: Point;
  rpm: number;
  locked: boolean;
}

export interface Worker {
  id: string;
  name: string;
  role: string;
  sectorId: SectorId;
  heartRate: number;
  motion: MotionState;
  distanceToRefugeM: number;
  batteryPct: number;
  position: Point;
}

export interface LogEntry {
  id: number;
  time: string;
  text: string;
  tone: LogTone;
}

export interface WorkerFilter {
  label: string;
  sectorId?: SectorId;
  maxDistanceM?: number;
  motion?: MotionState;
}

export interface Ramps {
  methane: number;
  drift: number;
  outage: number;
}

export interface PowerState {
  gridKw: number;
  gridOnline: boolean;
  batteryPct: number;
  batteryRuntimeH: number;
  nodeBatteryPct: number;
}

export interface TelemetryState {
  tick: number;
  nowMs: number | null;
  scenario: Scenario;
  role: Role;
  selectedSectorId: SectorId;
  ramps: Ramps;
  sectors: Record<SectorId, Sector>;
  fans: Fan[];
  workers: Worker[];
  power: PowerState;
  filter: WorkerFilter | null;
  acknowledgedIncidents: number[];
  rescueDispatched: boolean;
  log: LogEntry[];
  nextLogId: number;
}

export interface Incident {
  id: number;
  sectorId: SectorId;
  severity: Severity;
  title: string;
  metrics: string[];
}

export type TelemetryAction =
  | { type: 'tick'; nowMs: number }
  | { type: 'scenario'; scenario: Scenario; at: string }
  | { type: 'role'; role: Role }
  | { type: 'select'; sectorId: SectorId }
  | { type: 'filter'; filter: WorkerFilter | null; at: string }
  | { type: 'acknowledge'; incidentId: number; at: string }
  | { type: 'playbook'; action: PlaybookAction; at: string };

export const TICK_MS = 1000;
export const REFUGE_CAPACITY = 20;
const REFUGE_BASE_OCCUPANTS = 2;
const FAN_MAX_RPM = 2850;

export const ROLES: Role[] = ['safety', 'ventilation', 'rescue'];
export const ROLE_LABELS: Record<Role, string> = {
  safety: 'Safety Officer',
  ventilation: 'Ventilation Eng',
  rescue: 'Rescue Lead',
};

export const SCENARIO_LABELS: Record<Scenario, string> = {
  normal: 'Normal Shift',
  methane: 'Sector 4B Methane Surge',
  outage: 'Main Grid Outage',
};

export const SECTOR_IDS: SectorId[] = ['L1-INTAKE', 'L2-NORTH', 'L3-4B', 'L3-4C'];

export const SECTOR_META: Record<SectorId, { name: string; depthM: number; position: Point }> = {
  'L1-INTAKE': { name: 'Main Intake & Haulage', depthM: -180, position: { x: 330, y: 150 } },
  'L2-NORTH': { name: 'North Drift & Crusher Station', depthM: -340, position: { x: 520, y: 270 } },
  'L3-4B': { name: 'Sector 4B Deep Extraction Face', depthM: -520, position: { x: 560, y: 390 } },
  'L3-4C': { name: 'Sector 4C East Gallery & Refuge Chamber 4', depthM: -520, position: { x: 760, y: 390 } },
};

export const REFUGE_POSITION = SECTOR_META['L3-4C'].position;

export const FAN_LAYOUT: Array<{ id: string; sectorId: SectorId; position: Point }> = [
  { id: 'V-01', sectorId: 'L1-INTAKE', position: { x: 230, y: 150 } },
  { id: 'V-02', sectorId: 'L2-NORTH', position: { x: 800, y: 270 } },
  { id: 'V-03', sectorId: 'L2-NORTH', position: { x: 300, y: 270 } },
  { id: 'V-04', sectorId: 'L3-4B', position: { x: 470, y: 390 } },
];

const BASE_DISTANCE_M: Record<SectorId, number> = {
  'L1-INTAKE': 520,
  'L2-NORTH': 330,
  'L3-4B': 44,
  'L3-4C': 6,
};

const WORKER_ROSTER: Array<Pick<Worker, 'id' | 'name' | 'role' | 'sectorId'>> = [
  { id: 'UWB-041', name: 'Daniel Reyes', role: 'Shotfirer', sectorId: 'L3-4B' },
  { id: 'UWB-044', name: 'Priya Nair', role: 'Continuous Miner Op', sectorId: 'L3-4B' },
  { id: 'UWB-045', name: 'Marcus Hill', role: 'Roof Bolter', sectorId: 'L3-4B' },
  { id: 'UWB-047', name: 'Tomás Ruiz', role: 'Haulage Driver', sectorId: 'L3-4B' },
  { id: 'UWB-048', name: 'Aisha Bello', role: 'Electrician', sectorId: 'L3-4B' },
  { id: 'UWB-051', name: 'Lukas Weber', role: 'Ventilation Tech', sectorId: 'L3-4B' },
  { id: 'UWB-022', name: 'Helen Park', role: 'Crusher Operator', sectorId: 'L2-NORTH' },
  { id: 'UWB-026', name: 'Sam Okoye', role: 'Pump Mechanic', sectorId: 'L2-NORTH' },
  { id: 'UWB-012', name: 'Jonah Clarke', role: 'Haulage Supervisor', sectorId: 'L1-INTAKE' },
  { id: 'UWB-014', name: 'Grace Mensah', role: 'Surveyor', sectorId: 'L1-INTAKE' },
  { id: 'UWB-061', name: 'Ivan Petrov', role: 'Rescue Member', sectorId: 'L3-4C' },
  { id: 'UWB-063', name: 'Nadia Haddad', role: 'Refuge Attendant', sectorId: 'L3-4C' },
];

export const SEVERITY_TONE: Record<
  Severity,
  { label: string; hex: string; text: string; border: string; bg: string }
> = {
  nominal: {
    label: 'NOMINAL',
    hex: '#10B981',
    text: 'text-[#10B981]',
    border: 'border-[#10B981]/40',
    bg: 'bg-[#10B981]/10',
  },
  warning: {
    label: 'WARNING',
    hex: '#F59E0B',
    text: 'text-[#F59E0B]',
    border: 'border-[#F59E0B]/40',
    bg: 'bg-[#F59E0B]/10',
  },
  critical: {
    label: 'CRITICAL',
    hex: '#EF4444',
    text: 'text-[#EF4444]',
    border: 'border-[#EF4444]/50',
    bg: 'bg-[#EF4444]/10',
  },
};

const SEVERITY_RANK: Record<Severity, number> = { critical: 0, warning: 1, nominal: 2 };

const HISTORY_LENGTH = 30;

const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const round = (value: number, digits = 0) => {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
};
const noise = (tick: number, seed: number) =>
  (Math.sin(tick * 0.9 + seed) + Math.sin(tick * 0.37 + seed * 1.7)) / 2;

function homePosition(index: number, sectorId: SectorId): Point {
  const origin = SECTOR_META[sectorId].position;
  return {
    x: origin.x + ((index % 3) - 1) * 30,
    y: origin.y + (Math.floor(index / 3) % 2 === 0 ? -18 : 18),
  };
}

function readingsFor(id: SectorId, ramps: Ramps, tick: number): GasReading {
  const n = (seed: number) => noise(tick, seed);
  switch (id) {
    case 'L1-INTAKE':
      return {
        ch4: Math.max(0, round(0.03 + 0.01 * n(1), 2)),
        o2: round(20.8 + 0.1 * n(2), 1),
        co2: round(420 + 15 * n(3)),
        co: round(2 + 0.5 * n(4), 1),
        velocity: round(4.2 + 0.2 * n(5), 2),
        tempC: round(24 + 0.4 * n(6), 1),
      };
    case 'L2-NORTH': {
      const drift = ramps.drift;
      return {
        ch4: Math.max(0, round(0.05 + 0.02 * n(7), 2)),
        o2: round(20.6 + 0.1 * n(8), 1),
        co2: round(420 + 2820 * drift + 40 * n(9)),
        co: round(3 + n(10), 1),
        velocity: round(1.8 + 0.1 * n(11), 2),
        tempC: round(26 + 0.3 * n(12), 1),
      };
    }
    case 'L3-4B': {
      const m = ramps.methane;
      return {
        ch4: Math.max(0, round(0.22 + 1.23 * m + 0.03 * n(13), 2)),
        o2: round(20.9 - 1.8 * m + 0.08 * n(14), 1),
        co2: round(900 + 600 * m + 30 * n(15)),
        co: round(3 + 19 * m + 0.5 * n(16), 1),
        velocity: round(1.1 - 0.4 * m + 0.05 * n(17), 2),
        tempC: round(31 + 2 * m + 0.2 * n(18), 1),
      };
    }
    case 'L3-4C':
      return {
        ch4: Math.max(0, round(0.01 + 0.005 * n(19), 2)),
        o2: round(20.9 + 0.05 * n(20), 2),
        co2: round(410 + 10 * n(21)),
        co: round(0.5 + 0.2 * n(22), 1),
        velocity: round(0.2 + 0.05 * n(23), 2),
        tempC: round(22 + 0.2 * n(24), 1),
      };
  }
}

function severityFor(id: SectorId, reading: GasReading): Severity {
  if (id === 'L3-4B') {
    if (reading.ch4 >= 1.25 || reading.o2 < 19.5) return 'critical';
    if (reading.ch4 >= 0.5 || reading.o2 < 20) return 'warning';
    return 'nominal';
  }
  if (id === 'L2-NORTH') return reading.co2 >= 2500 ? 'warning' : 'nominal';
  if (id === 'L3-4C') return reading.o2 < 19.5 ? 'critical' : 'nominal';
  return 'nominal';
}

function pushHistory(history: number[], value: number): number[] {
  return [...history, value].slice(-HISTORY_LENGTH);
}

function buildSectors(
  previous: Record<SectorId, Sector> | null,
  ramps: Ramps,
  tick: number,
): Record<SectorId, Sector> {
  const sectors = {} as Record<SectorId, Sector>;
  for (const id of SECTOR_IDS) {
    const reading = readingsFor(id, ramps, tick);
    const prior = previous?.[id];
    sectors[id] = {
      id,
      name: SECTOR_META[id].name,
      depthM: SECTOR_META[id].depthM,
      reading,
      ch4History: pushHistory(prior?.ch4History ?? [], reading.ch4),
      o2History: pushHistory(prior?.o2History ?? [], reading.o2),
      severity: severityFor(id, reading),
    };
  }
  return sectors;
}

function stepRamps(ramps: Ramps, scenario: Scenario): Ramps {
  if (scenario === 'normal') return { methane: 0, drift: 0, outage: 0 };

  const targetMethane = scenario === 'methane' ? 1 : ramps.methane;
  const targetOutage = scenario === 'outage' ? 1 : ramps.outage;
  return {
    methane: lerp(ramps.methane, targetMethane, 0.2),
    drift: lerp(ramps.drift, 1, 0.2),
    outage: lerp(ramps.outage, targetOutage, 0.2),
  };
}

function stepFans(previous: Fan[], ramps: Ramps, tick: number): Fan[] {
  const mainsScale = 1 - 0.5 * ramps.outage;
  return previous.map((fan) => {
    const seed = Number(fan.id.slice(-1));
    const computed =
      fan.id === 'V-04'
        ? Math.min(FAN_MAX_RPM, 1200 + 1650 * ramps.methane + 8 * noise(tick, seed))
        : (fan.id === 'V-01' ? 1480 : fan.id === 'V-02' ? 1500 : 1100) *
          mainsScale *
          (1 + 0.01 * noise(tick, seed));
    return { ...fan, rpm: Math.round(fan.locked ? FAN_MAX_RPM : computed) };
  });
}

function stepWorkers(previous: Worker[], ramps: Ramps, tick: number): Worker[] {
  return previous.map((worker, index) => {
    const evacuating = worker.sectorId === 'L3-4B' && ramps.methane > 0.5;
    const restDistance = BASE_DISTANCE_M[worker.sectorId] + (index % 3) * 4;
    const distanceToRefugeM = evacuating
      ? Math.max(6, Math.round(worker.distanceToRefugeM - 4))
      : Math.round(lerp(worker.distanceToRefugeM, restDistance, 0.3));
    const motion: MotionState = evacuating
      ? 'Evacuating'
      : (tick + index) % 4 === 0
        ? 'Stationary'
        : 'Moving';
    const target = evacuating
      ? {
          x: REFUGE_POSITION.x + ((index % 5) - 2) * 11,
          y: REFUGE_POSITION.y + (Math.floor(index / 5) - 1) * 11,
        }
      : homePosition(index, worker.sectorId);
    const pace = evacuating ? 0.12 : 0.2;
    const restingHeartRate = 74 + ((index * 7) % 14);
    const heartTarget =
      restingHeartRate + (evacuating ? 42 * ramps.methane : 0) + 3 * noise(tick, index + 30);

    return {
      ...worker,
      motion,
      distanceToRefugeM,
      heartRate: Math.round(lerp(worker.heartRate, heartTarget, 0.5)),
      batteryPct: round(Math.max(0, worker.batteryPct - 0.01), 2),
      position: {
        x: round(lerp(worker.position.x, target.x, pace), 1),
        y: round(lerp(worker.position.y, target.y, pace), 1),
      },
    };
  });
}

function stepPower(previous: PowerState, ramps: Ramps, tick: number): PowerState {
  const batteryPct = round(clamp(previous.batteryPct - ramps.outage * 0.04, 0, 100), 2);
  return {
    gridKw: Math.round(lerp(previous.gridKw, (1 - ramps.outage) * (6240 + 120 * noise(tick, 4)), 0.3)),
    gridOnline: ramps.outage < 0.5,
    batteryPct,
    batteryRuntimeH: round((14.5 * batteryPct) / 94.2, 1),
    nodeBatteryPct: Math.round(clamp(100 - 82 * ramps.drift - 15 * ramps.outage, 0, 100)),
  };
}

function appendLog(state: TelemetryState, text: string, tone: LogTone, time: string): TelemetryState {
  const entry: LogEntry = { id: state.nextLogId, time, text, tone };
  return { ...state, nextLogId: state.nextLogId + 1, log: [entry, ...state.log].slice(0, 60) };
}

export function formatClock(ms: number, timeZone?: string): string {
  return new Date(ms).toLocaleTimeString('en-GB', { hour12: false, timeZone });
}

export function createInitialState(): TelemetryState {
  const initialRamps: Ramps = { methane: 1, drift: 1, outage: 0 };
  let sectors: Record<SectorId, Sector> | null = null;
  for (let tick = -HISTORY_LENGTH + 1; tick <= 0; tick++) {
    sectors = buildSectors(sectors, initialRamps, tick);
  }

  const workers: Worker[] = WORKER_ROSTER.map((entry, index) => ({
    ...entry,
    heartRate: 74 + ((index * 7) % 14),
    motion: 'Moving',
    distanceToRefugeM: BASE_DISTANCE_M[entry.sectorId] + (index % 3) * 4,
    batteryPct: 96 - index * 3,
    position: homePosition(index, entry.sectorId),
  }));

  const fans: Fan[] = FAN_LAYOUT.map((fan) => ({ ...fan, rpm: 0, locked: false }));

  const base: TelemetryState = {
    tick: 0,
    nowMs: null,
    scenario: 'methane',
    role: 'safety',
    selectedSectorId: 'L3-4B',
    ramps: initialRamps,
    sectors: sectors as Record<SectorId, Sector>,
    fans: stepFans(fans, initialRamps, 0),
    workers,
    power: {
      gridKw: 6240,
      gridOnline: true,
      batteryPct: 94.2,
      batteryRuntimeH: 14.5,
      nodeBatteryPct: 18,
    },
    filter: null,
    acknowledgedIncidents: [],
    rescueDispatched: false,
    log: [],
    nextLogId: 1,
  };

  const withSystemLog = appendLog(base, 'Telemetry link established — 4 sectors, 12 UWB beacons', 'info', '--:--:--');
  return appendLog(
    withSystemLog,
    'Sector 4B methane surge detected — Incident #402 opened',
    'critical',
    '--:--:--',
  );
}

export function stepTelemetry(state: TelemetryState, nowMs: number): TelemetryState {
  const tick = state.tick + 1;
  const ramps = stepRamps(state.ramps, state.scenario);
  return {
    ...state,
    tick,
    nowMs,
    ramps,
    sectors: buildSectors(state.sectors, ramps, tick),
    fans: stepFans(state.fans, ramps, tick),
    workers: stepWorkers(state.workers, ramps, tick),
    power: stepPower(state.power, ramps, tick),
  };
}

const SCENARIO_LOG: Record<Scenario, { text: string; tone: LogTone }> = {
  normal: { text: 'Normal shift restored — all levels nominal', tone: 'nominal' },
  methane: { text: 'Simulated Sector 4B methane surge initiated', tone: 'critical' },
  outage: { text: 'Main grid outage simulated — battery backup only', tone: 'warning' },
};

export function telemetryReducer(state: TelemetryState, action: TelemetryAction): TelemetryState {
  switch (action.type) {
    case 'tick':
      return stepTelemetry(state, action.nowMs);
    case 'scenario': {
      const log = SCENARIO_LOG[action.scenario];
      return appendLog({ ...state, scenario: action.scenario }, log.text, log.tone, action.at);
    }
    case 'role':
      return { ...state, role: action.role };
    case 'select':
      return { ...state, selectedSectorId: action.sectorId };
    case 'filter': {
      const next = { ...state, filter: action.filter };
      return action.filter
        ? appendLog(next, `Roster filter applied: ${action.filter.label}`, 'info', action.at)
        : next;
    }
    case 'acknowledge':
      return appendLog(
        {
          ...state,
          acknowledgedIncidents: [...state.acknowledgedIncidents, action.incidentId],
        },
        `Incident #${action.incidentId} acknowledged`,
        'info',
        action.at,
      );
    case 'playbook':
      return applyPlaybook(state, action.action, action.at);
  }
}

function applyPlaybook(state: TelemetryState, action: PlaybookAction, at: string): TelemetryState {
  switch (action) {
    case 'strobes':
      return appendLog(state, 'Sector strobes & sirens triggered — Sector 4B (-520m)', 'warning', at);
    case 'lockFan': {
      const fans = state.fans.map((fan) => (fan.id === 'V-04' ? { ...fan, locked: true } : fan));
      return appendLog({ ...state, fans }, 'Fan V-04 locked at 100% override', 'warning', at);
    }
    case 'dispatchRescue':
      return appendLog(
        { ...state, rescueDispatched: true },
        'Rescue Team Alpha dispatched to Sector 4B',
        'critical',
        at,
      );
  }
}

export function parseWorkerQuery(text: string): WorkerFilter | null {
  const query = text.trim().toLowerCase();
  if (!query) return null;

  const sectorId: SectorId | undefined = /4\s*b/.test(query)
    ? 'L3-4B'
    : /4\s*c|refuge/.test(query)
      ? 'L3-4C'
      : /-?340|level 2|\bl2\b|north/.test(query)
        ? 'L2-NORTH'
        : /-?180|level 1|\bl1\b|intake/.test(query)
          ? 'L1-INTAKE'
          : undefined;
  const distanceMatch = query.match(/(\d+)\s*m\b/);
  const maxDistanceM = distanceMatch ? Number(distanceMatch[1]) : undefined;
  const motion: MotionState | undefined = /evacuat/.test(query)
    ? 'Evacuating'
    : /stationary/.test(query)
      ? 'Stationary'
      : /moving/.test(query)
        ? 'Moving'
        : undefined;

  if (!sectorId && maxDistanceM === undefined && !motion) return null;

  const parts = [
    sectorId ? SECTOR_META[sectorId].name : null,
    maxDistanceM !== undefined ? `≤ ${maxDistanceM} m to refuge` : null,
    motion ?? null,
  ].filter(Boolean);
  return { label: parts.join(' • '), sectorId, maxDistanceM, motion };
}

export function workerMatchesFilter(
  worker: Worker,
  filter: WorkerFilter | null,
): boolean {
  if (!filter) return true;
  if (filter.sectorId && worker.sectorId !== filter.sectorId) return false;
  if (filter.maxDistanceM !== undefined && worker.distanceToRefugeM > filter.maxDistanceM) return false;
  if (filter.motion && worker.motion !== filter.motion) return false;
  return true;
}

export function deriveIncidents(state: TelemetryState): Incident[] {
  const incidents: Incident[] = [];

  const breach = state.sectors['L3-4B'];
  if (breach.severity !== 'nominal') {
    const fan = state.fans.find((f) => f.id === 'V-04');
    const inRadius = state.workers.filter((w) => w.sectorId === 'L3-4B').length;
    incidents.push({
      id: 402,
      sectorId: 'L3-4B',
      severity: breach.severity,
      title:
        breach.severity === 'critical'
          ? 'INCIDENT #402 • SECTOR 4B (-520m) METHANE SURGE'
          : 'INCIDENT #402 • SECTOR 4B (-520m) GAS DRIFT',
      metrics: [
        `${breach.reading.ch4.toFixed(2)}% CH₄`,
        `O₂ ${breach.reading.o2.toFixed(1)}%`,
        `${inRadius} Workers in Radius`,
        `Fan V-04 ${fan?.locked ? 'Locked at 100%' : 'Auto-Boosted'}`,
      ],
    });
  }

  const north = state.sectors['L2-NORTH'];
  if (north.severity !== 'nominal') {
    incidents.push({
      id: 318,
      sectorId: 'L2-NORTH',
      severity: north.severity,
      title: 'DRIFT ALERT • LEVEL 2 (-340m) CO₂ & NODE BATTERY',
      metrics: [
        `CO₂ ${Math.round(north.reading.co2).toLocaleString('en-US')} ppm`,
        `Relay Node B at ${state.power.nodeBatteryPct}% Battery`,
      ],
    });
  }

  if (!state.power.gridOnline) {
    incidents.push({
      id: 77,
      sectorId: 'L1-INTAKE',
      severity: 'critical',
      title: 'MAIN GRID OUTAGE • SURFACE SUBSTATION',
      metrics: [
        'Battery Backup Only',
        `${state.power.batteryPct.toFixed(1)}% • ${state.power.batteryRuntimeH} h runtime`,
      ],
    });
  }

  const refuge = state.sectors['L3-4C'];
  const occupied =
    REFUGE_BASE_OCCUPANTS +
    state.workers.filter(
      (w) => w.sectorId === 'L3-4C' || (w.motion === 'Evacuating' && w.distanceToRefugeM <= 8),
    ).length;
  incidents.push({
    id: 12,
    sectorId: 'L3-4C',
    severity: refuge.severity,
    title: 'REFUGE CHAMBER 4 (-520m) READY',
    metrics: [
      'Positive Pressure Active',
      `O₂ ${refuge.reading.o2.toFixed(1)}%`,
      `Capacity ${occupied}/${REFUGE_CAPACITY}`,
    ],
  });

  return incidents.sort((a, b) => SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity]);
}
