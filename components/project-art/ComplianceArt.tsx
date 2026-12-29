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

export function AutomationArt() {
  return (
    <Canvas label="A file enters a flow, goes to an approval step, returns if rejected, and otherwise passes to an AI agent that prepares the report">
      <path d="M92 124H140M238 124H282M352 124H384" strokeWidth={2.5} className="stroke-navy" />
      <ArrowHead x={148} y={124} />
      <ArrowHead x={290} y={124} />
      <ArrowHead x={392} y={124} />
      <path d="M194 176V226H58V172" fill="none" strokeWidth={2.5} strokeDasharray="6 4" className="stroke-flag" />
      <ArrowHead x={58} y={162} rotate={-90} className="fill-flag" />
      <Label x={126} y={250}>Sent back</Label>

      <path d="M26 86H72L90 104V158H26Z" strokeWidth={1.5} className="fill-white stroke-muted" />
      <Lines x={38} y={112} widths={[38, 28, 38]} gap={12} />
      <Label x={58} y={70}>File</Label>

      <path d="M194 76L240 124L194 172L148 124Z" className="fill-navy" />
      <Tick x={193} y={124} />
      <Label x={194} y={62}>Approval</Label>

      <circle cx={322} cy={124} r={32} className="fill-navy" />
      <path d="M322 104q3 17 20 20q-17 3 -20 20q-3 -17 -20 -20q17 -3 20 -20Z" className="fill-white" />
      <Label x={322} y={70}>AI agent</Label>

      <rect x={396} y={84} width={62} height={80} strokeWidth={1.5} className="fill-white stroke-muted" />
      <path d="M410 148V128M424 148V112M438 148V120" strokeWidth={8} className="stroke-navy" />
      <Label x={427} y={70}>Report</Label>
    </Canvas>
  );
}
