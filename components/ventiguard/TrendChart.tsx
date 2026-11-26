'use client';

const WIDTH = 340;
const HEIGHT = 140;
const PAD_X = 28;
const PAD_Y = 10;
const CH4_RANGE = { min: 0, max: 2 };
const O2_RANGE = { min: 17, max: 21 };
const CH4_ALERT = 1.25;
const O2_ALERT = 19.5;

function toPoints(values: number[], range: { min: number; max: number }) {
  const innerWidth = WIDTH - PAD_X * 2;
  const innerHeight = HEIGHT - PAD_Y * 2;
  const step = values.length > 1 ? innerWidth / (values.length - 1) : innerWidth;
  return values
    .map((value, index) => {
      const ratio = (value - range.min) / (range.max - range.min);
      const x = PAD_X + index * step;
      const y = PAD_Y + innerHeight * (1 - Math.min(1, Math.max(0, ratio)));
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

function yFor(value: number, range: { min: number; max: number }) {
  const ratio = (value - range.min) / (range.max - range.min);
  return PAD_Y + (HEIGHT - PAD_Y * 2) * (1 - ratio);
}

export function TrendChart({ ch4History, o2History }: { ch4History: number[]; o2History: number[] }) {
  const latestCh4 = ch4History.at(-1) ?? 0;
  const latestO2 = o2History.at(-1) ?? 0;

  return (
    <figure>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="h-36 w-full"
        role="img"
        aria-label={`CH4 ${latestCh4.toFixed(2)} percent and O2 ${latestO2.toFixed(1)} percent over the last ${ch4History.length} seconds`}
      >
        <line x1={PAD_X} x2={WIDTH - PAD_X} y1={yFor(CH4_ALERT, CH4_RANGE)} y2={yFor(CH4_ALERT, CH4_RANGE)} stroke="#EF4444" strokeDasharray="4 4" strokeOpacity="0.7" />
        <line x1={PAD_X} x2={WIDTH - PAD_X} y1={yFor(O2_ALERT, O2_RANGE)} y2={yFor(O2_ALERT, O2_RANGE)} stroke="#06B6D4" strokeDasharray="4 4" strokeOpacity="0.5" />
        <text x={WIDTH - PAD_X + 2} y={yFor(CH4_ALERT, CH4_RANGE) + 3} className="fill-[#EF4444] font-mono text-[9px]">1.25</text>
        <text x={WIDTH - PAD_X + 2} y={yFor(O2_ALERT, O2_RANGE) + 3} className="fill-[#06B6D4] font-mono text-[9px]">19.5</text>
        <text x="2" y={PAD_Y + 4} className="fill-slate-500 font-mono text-[9px]">CH₄ 2%</text>
        <text x="2" y={HEIGHT - PAD_Y} className="fill-slate-500 font-mono text-[9px]">0</text>
        <polyline points={toPoints(ch4History, CH4_RANGE)} fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinejoin="round" />
        <polyline points={toPoints(o2History, O2_RANGE)} fill="none" stroke="#06B6D4" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <figcaption className="mt-1 flex items-center justify-between font-mono text-[11px] tabular-nums">
        <span className="text-[#F59E0B]">CH₄ {latestCh4.toFixed(2)}%</span>
        <span className="text-[#06B6D4]">O₂ {latestO2.toFixed(1)}%</span>
      </figcaption>
    </figure>
  );
}
