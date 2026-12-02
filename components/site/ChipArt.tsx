/* The processor and its traces, drawn to scale: a green substrate, solder-mask edge, ceramic capacitors, a
   corner pin-1 mark and a dark metal heat spreader (the BitFest logo is laid over it as HTML). Traces leave
   the package on its leads and turn at 45° to the row of their event, as they do on a circuit board.

   One drawing per layout width, so that every angle is a true 45° and every line is a whole pixel wide. */

export type ChipSize = { id: string; mid: number; row: number; chip: number };
export const CHIP_SIZES: ChipSize[] = [
  { id: "xs", mid: 106, row: 54, chip: 64 },
  { id: "sm", mid: 132, row: 54, chip: 86 },
  { id: "md", mid: 240, row: 54, chip: 148 },
  { id: "lg", mid: 336, row: 45, chip: 208 },
  { id: "xl", mid: 420, row: 45, chip: 236 },
  { id: "xxl", mid: 420, row: 64, chip: 296 },
];
const ROWS = 7;

/** The trace of event i, from its name (the dot) to the chip's lead. */
function trace(i: number, s: ChipSize) {
  const r = i % ROWS, right = i >= ROWS;
  const w = (s.mid - s.chip) / 2, cy = (s.row * ROWS) / 2, k = r - (ROWS - 1) / 2;
  const y0 = s.row * (r + 0.5), y1 = cy + k * s.chip * 0.115;
  const X = (x: number) => (right ? s.mid - x : x);
  if (k === 0) return `M${X(0)} ${y0}H${X(w)}`;
  // Outer rows turn closest to the chip, so no two traces cross.
  const lane = w - w * (0.2 + 0.19 * (Math.abs(k) === 3 ? 0 : Math.abs(k) === 2 ? 1 : 2));
  const c = Math.min(w * 0.13, Math.abs(y1 - y0) / 2.2), d = Math.sign(y1 - y0);
  return `M${X(0)} ${y0}H${X(lane - c)}L${X(lane)} ${y0 + d * c}V${y1 - d * c}L${X(lane + c)} ${y1}H${X(w)}`;
}

/* A ceramic capacitor: tan body, tinned ends. */
const Cap = ({ x, y, v = false }: { x: number; y: number; v?: boolean }) => (
  <g transform={`translate(${x} ${y})${v ? " rotate(90)" : ""}`}>
    <rect x="-4.5" y="-2.4" width="9" height="4.8" rx="0.7" fill="#02211a" opacity="0.35" transform="translate(0.6 0.9)" />
    <rect x="-4.5" y="-2.4" width="9" height="4.8" rx="0.7" fill="#d9dcd6" />
    <rect x="-2.4" y="-2.4" width="4.8" height="4.8" fill="#a98a5c" />
    <rect x="-2.4" y="-2.4" width="4.8" height="1.3" fill="#c4a878" />
  </g>
);

function Package({ id }: { id: string }) {
  const u = (n: string) => `url(#chip-${id}-${n})`;
  const at = [...Array(ROWS)].map((_, k) => 100 + (k - 3) * 23);
  return (
    <g>
      <defs>
        <linearGradient id={`chip-${id}-sub`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#12664d" /><stop offset="1" stopColor="#064534" /></linearGradient>
        <linearGradient id={`chip-${id}-flange`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4c655c" /><stop offset="0.5" stopColor="#263c35" /><stop offset="1" stopColor="#14241f" /></linearGradient>
        <linearGradient id={`chip-${id}-lid`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2c463d" /><stop offset="0.34" stopColor="#1c322b" /><stop offset="0.52" stopColor="#24392f" /><stop offset="1" stopColor="#101f1a" /></linearGradient>
        <linearGradient id={`chip-${id}-lead`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0d998" /><stop offset="1" stopColor="#b48a31" /></linearGradient>
        <filter id={`chip-${id}-soft`} x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id={`chip-${id}-near`} x="-10%" y="-10%" width="120%" height="125%"><feGaussianBlur stdDeviation="2" /></filter>
      </defs>
      <rect x="10" y="16" width="180" height="184" rx="8" fill="#06382b" opacity="0.28" filter={u("soft")} />
      {/* Leads, half under the substrate. */}
      {at.map((y) => <g key={y} fill={u("lead")}><rect x="-5" y={y - 2.5} width="12" height="5" rx="1" /><rect x="193" y={y - 2.5} width="12" height="5" rx="1" /></g>)}
      <rect width="200" height="200" rx="7" fill={u("sub")} />
      <rect x="0.5" y="0.5" width="199" height="199" rx="6.500" fill="none" stroke="#fff" strokeOpacity="0.16" />
      <rect x="4" y="4" width="192" height="192" rx="4.500" fill="none" stroke="#f3d88a" strokeOpacity="0.28" strokeWidth="0.7" />
      <path d="M10 190V178L22 190Z" fill="#e3c36b" />
      {[[13, 13], [187, 13], [187, 187]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="2.6" fill="#d8b75f" />)}
      <Cap x={78} y={16} /><Cap x={92} y={16} /><Cap x={106} y={16} /><Cap x={120} y={16} />
      <Cap x={85} y={184} /><Cap x={99} y={184} /><Cap x={113} y={184} />
      <Cap x={16} y={88} v /><Cap x={16} y={102} v /><Cap x={184} y={96} v /><Cap x={184} y={110} v />
      {/* Heat spreader: flange with its four ears, then the raised lid. */}
      <path d="M36 33H164Q168 33 168 37V46H175V154H168V163Q168 167 164 167H36Q32 167 32 163V154H25V46H32V37Q32 33 36 33Z" fill="#021c15" opacity="0.5" filter={u("near")} transform="translate(0 3)" />
      <path d="M36 30H164Q168 30 168 34V44H172Q175 44 175 47V153Q175 156 172 156H168V166Q168 170 164 170H36Q32 170 32 166V156H28Q25 156 25 153V47Q25 44 28 44H32V34Q32 30 36 30Z" fill={u("flange")} stroke="#0c1a16" strokeOpacity="0.5" strokeWidth="0.6" />
      <rect x="38" y="37" width="124" height="126" rx="5" fill={u("lid")} />
      <rect x="38.500" y="37.500" width="123" height="125" rx="4.500" fill="none" stroke="#fff" strokeOpacity="0.13" />
      <path d="M43 162.500H157Q161.500 162.500 161.500 158V42" fill="none" stroke="#000" strokeOpacity="0.4" strokeWidth="0.8" />
    </g>
  );
}

/** The whole figure: package and traces, with the lit event's trace drawn in gold. */
export default function ChipArt({ active }: { active: number }) {
  return (
    <>
      {CHIP_SIZES.map((s) => {
        const h = s.row * ROWS;
        return (
          <svg key={s.id} aria-hidden className={`bf-art bf-art-${s.id}`} width={s.mid} height={h} viewBox={`0 0 ${s.mid} ${h}`}>
            <g className="bf-traces">{[...Array(ROWS * 2)].map((_, i) => <path key={i} d={trace(i, s)} pathLength={1} style={{ animationDelay: `${0.55 + (i % ROWS) * 0.05}s` }} />)}</g>
            <path key={active} className="bf-trace-on" d={trace(active, s)} pathLength={1} />
            <g transform={`translate(${(s.mid - s.chip) / 2} ${(h - s.chip) / 2}) scale(${s.chip / 200})`}><Package id={s.id} /></g>
          </svg>
        );
      })}
    </>
  );
}
