import { ArrowHead, Canvas, Label, Lines, Tick } from "./primitives";

export function KycArt() {
  return (
    <Canvas label="Before: the sanctions check sat outside the payment path. After: the check is a gate inside it, and flagged payments are held.">
      <Label x={24} y={36} anchor="start" className="fill-muted">Before</Label>
      <path d="M52 80H424" strokeWidth={2.5} className="stroke-navy" />
      <circle cx={42} cy={80} r={13} className="fill-navy" />
      <ArrowHead x={436} y={80} />
      <path d="M330 80V104" strokeWidth={2} strokeDasharray="5 4" className="stroke-flag" />
      <rect x={272} y={104} width={116} height={32} fill="none" strokeWidth={2} strokeDasharray="5 4" className="stroke-flag" />
      <Label x={330} y={126}>Check later</Label>

      <line x1={24} x2={456} y1={160} y2={160} className="stroke-line" />

      <Label x={24} y={192} anchor="start" className="fill-muted">After</Label>
      <path d="M52 226H424" strokeWidth={2.5} className="stroke-navy" />
      <circle cx={42} cy={226} r={13} className="fill-navy" />
      <ArrowHead x={436} y={226} />
      <path d="M224 192L258 204V230C258 248 243 259 224 266C205 259 190 248 190 230V204Z" className="fill-flag" />
      <Tick x={223} y={229} />
      <path d="M258 240C290 244 290 272 318 272" fill="none" strokeWidth={2.5} className="stroke-flag" />
      <ArrowHead x={328} y={272} className="fill-flag" />
      <Label x={338} y={278} anchor="start">Held</Label>
      <Label x={456} y={210} anchor="end">Cleared</Label>
    </Canvas>
  );
}

export function DocumentArt() {
  const rows = ["In review", "Approved", "Approved", "Filed"];
  return (
    <Canvas label="A stack of signed paper forms becomes an electronic list where every document shows its status">
      {[
        [30, 92, -9], [40, 84, -3], [48, 78, 4],
      ].map(([x, y, angle], i) => (
        <g key={i} transform={`rotate(${angle} ${x + 55} ${y + 70})`}>
          <rect x={x} y={y} width={108} height={142} strokeWidth={1.5} className="fill-white stroke-muted" />
          {i === 2 && <Lines x={x + 14} y={y + 18} widths={[78, 64, 78, 50, 70]} />}
          {i === 2 && <path d={`M${x + 16} ${y + 118}q8 -20 14 -4t14 -4t16 -2t20 -4`} fill="none" strokeWidth={2} className="stroke-navy" />}
        </g>
      ))}
      <path d="M176 150H208" strokeWidth={2.5} className="stroke-navy" />
      <ArrowHead x={218} y={150} />
      <rect x={232} y={44} width={224} height={212} className="fill-white" />
      <rect x={232} y={44} width={224} height={30} className="fill-navy" />
      {rows.map((status, i) => {
        const y = 98 + i * 41;
        return (
          <g key={i}>
            <rect x={248} y={y - 10} width={16} height={20} className="fill-line" />
            <Lines x={274} y={y - 6} widths={[58, 38]} gap={10} />
            <Label x={442} y={y + 6} anchor="end">{status}</Label>
            {i < rows.length - 1 && <line x1={248} x2={440} y1={y + 20} y2={y + 20} className="stroke-line" />}
            {i === 0 && <rect x={232} y={y - 20} width={5} height={36} className="fill-flag" />}
          </g>
        );
      })}
    </Canvas>
  );
}

/** Answers in the drawn list. One employee no longer needs access. */
const ANSWERS = [true, true, false, true];
const MANAGERS_Y = [84, 150, 216];

export function AutomationArt() {
  return (
    <Canvas label="Managers confirm who still needs access, the answers land in a list, the team checks it, and an AI agent writes the report">
      <Label x={48} y={40}>Managers</Label>
      {MANAGERS_Y.map((y) => (
        <g key={y}>
          <path d={`M72 ${y}C106 ${y} 100 150 134 150`} fill="none" strokeWidth={2} className="stroke-navy" />
          <circle cx={48} cy={y - 11} r={9} className="fill-navy" />
          <path d={`M30 ${y + 19}a18 17 0 0 1 36 0Z`} className="fill-navy" />
        </g>
      ))}
      <ArrowHead x={144} y={150} />

      <Label x={204} y={40}>Answers</Label>
      <rect x={150} y={62} width={108} height={176} className="fill-white" />
      <rect x={150} y={62} width={108} height={18} className="fill-navy" />
      {ANSWERS.map((isNeeded, i) => {
        const y = 102 + i * 37;
        return (
          <g key={i}>
            <Lines x={162} y={y - 7} widths={[46, 30]} gap={10} />
            <circle cx={238} cy={y} r={11} className={isNeeded ? "fill-navy" : "fill-flag"} />
            {isNeeded ? (
              <Tick x={237} y={y} />
            ) : (
              <path d={`M234 ${y - 4}l8 8m0 -8l-8 8`} strokeWidth={2.5} className="stroke-white" />
            )}
          </g>
        );
      })}

      <path d="M258 150H280M340 150H352M404 150H412" strokeWidth={2.5} className="stroke-navy" />
      <ArrowHead x={290} y={150} />
      <ArrowHead x={361} y={150} />
      <ArrowHead x={421} y={150} />

      <Label x={315} y={106}>Check</Label>
      <path d="M315 125L340 150L315 175L290 150Z" className="fill-navy" />
      <Tick x={314} y={150} />

      <Label x={382} y={210}>AI agent</Label>
      <circle cx={382} cy={150} r={22} className="fill-navy" />
      <path d="M382 136q2 12 14 14q-12 2 -14 14q-2 -12 -14 -14q12 -2 14 -14Z" className="fill-white" />

      <Label x={444} y={106}>Report</Label>
      <rect x={423} y={122} width={42} height={56} strokeWidth={1.5} className="fill-white stroke-muted" />
      <Lines x={431} y={132} widths={[26, 18, 26, 20]} gap={11} />
    </Canvas>
  );
}
