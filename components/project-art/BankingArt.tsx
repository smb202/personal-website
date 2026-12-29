import { ArrowHead, Canvas, Label, Lines, Tick } from "./primitives";

/** Example widths, chosen for the drawing. No bank data. */
const RANKED_CLIENTS = [168, 142, 118, 70, 52, 34];
const SHORTLIST = 3;

export function TradeFinanceArt() {
  return (
    <Canvas label="Rows of transaction data become a ranking of clients, and the top three go into proposals">
      {Array.from({ length: 9 }, (_, row) => (
        <g key={row} className={row === 0 ? "fill-navy" : "fill-line"}>
          {[0, 1, 2].map((col) => (
            <rect key={col} x={24 + col * 42} y={62 + row * 22} width={36} height={14} />
          ))}
        </g>
      ))}
      <Label x={84} y={44}>Transactions</Label>
      <path d="M162 158H194" strokeWidth={2.5} className="stroke-navy" />
      <ArrowHead x={204} y={158} />
      <Label x={220} y={44} anchor="start">Clients, ranked</Label>
      {RANKED_CLIENTS.map((width, i) => (
        <rect key={i} x={220} y={62 + i * 33} width={width} height={20} className={i < SHORTLIST ? "fill-flag" : "fill-muted/40"} />
      ))}
      <path d="M400 62H412V148H400" fill="none" strokeWidth={2} className="stroke-ink" />
      <Label x={422} y={100} anchor="start">EBRD</Label>
      <Label x={422} y={122} anchor="start">ADB</Label>
    </Canvas>
  );
}

export function FundingArt() {
  const stages = [
    { name: "Prepare", cards: 3 }, { name: "Check", cards: 2 }, { name: "Track", cards: 2 }, { name: "Pay out", cards: 1 },
  ];
  return (
    <Canvas label="A board with four stages, prepare, check, track and pay out. One program has reached the last stage.">
      {stages.map((stage, i) => {
        const x = 22 + i * 111;
        const isLast = i === stages.length - 1;
        return (
          <g key={stage.name}>
            <rect x={x} y={58} width={103} height={206} className="fill-white" />
            <rect x={x} y={58} width={103} height={4} className={isLast ? "fill-flag" : "fill-navy"} />
            <Label x={x} y={44} anchor="start">{stage.name}</Label>
            {Array.from({ length: stage.cards }, (_, c) => (
              <g key={c}>
                <rect x={x + 10} y={76 + c * 60} width={83} height={50} className={isLast ? "fill-flag" : "fill-panel"} />
                {isLast ? <Tick x={x + 50} y={101} /> : <Lines x={x + 20} y={90 + c * 60} widths={[58, 40]} />}
              </g>
            ))}
          </g>
        );
      })}
    </Canvas>
  );
}

/** Positions of the eight monitored branches around the core system. */
const BRANCHES = [
  [70, 60], [180, 38], [300, 38], [410, 60], [410, 220], [300, 248], [180, 248], [70, 220],
] as const;
const INCIDENT = 3;

export function MonitoringArt() {
  return (
    <Canvas label="Eight bank branches connected to one core system, with an incident marked at one branch">
      {BRANCHES.map(([x, y], i) => (
        <g key={i}>
          <line x1={240} y1={142} x2={x} y2={y} strokeWidth={2} strokeDasharray={i === INCIDENT ? "6 4" : undefined} className={i === INCIDENT ? "stroke-flag" : "stroke-navy/40"} />
          <path
            d={`M${x - 20} ${y - 6}L${x} ${y - 20}L${x + 20} ${y - 6}V${y + 18}H${x - 20}Z`}
            className={i === INCIDENT ? "fill-flag" : "fill-navy"}
          />
          <path d={`M${x - 9} ${y}V${y + 12}M${x} ${y}V${y + 12}M${x + 9} ${y}V${y + 12}`} strokeWidth={3} className="stroke-white" />
        </g>
      ))}
      <rect x={174} y={106} width={132} height={72} className="fill-white" />
      <rect x={174} y={106} width={132} height={4} className="fill-navy" />
      <Label x={240} y={134}>Core system</Label>
      <path d="M190 158H216L224 146L234 168L242 158H290" fill="none" strokeWidth={2} className="stroke-navy" />
      <Label x={410} y={104}>Incident</Label>
      <Label x={240} y={290} className="fill-muted">8 branches</Label>
    </Canvas>
  );
}

export function RequirementsArt() {
  const notes = [
    { x: 24, y: 40, widths: [92, 60] }, { x: 48, y: 122, widths: [70, 92] }, { x: 24, y: 204, widths: [92, 74] },
  ];
  return (
    <Canvas label="Three comments from branch staff are turned into one numbered specification">
      {notes.map((note, i) => (
        <g key={i}>
          <path
            d={`M${note.x} ${note.y}h122v46h-88l-14 14v-14h-20Z`}
            strokeWidth={1.5}
            className="fill-white stroke-muted"
          />
          <Lines x={note.x + 15} y={note.y + 14} widths={note.widths} />
          <path d={`M${note.x + 130} ${note.y + 24}C220 ${note.y + 24} 210 148 254 148`} fill="none" strokeWidth={2} className="stroke-navy" />
        </g>
      ))}
      <ArrowHead x={264} y={148} />
      <rect x={278} y={32} width={176} height={236} className="fill-white" />
      <rect x={278} y={32} width={176} height={4} className="fill-flag" />
      <Label x={296} y={66} anchor="start">Specification</Label>
      {[1, 2, 3, 4].map((n) => (
        <g key={n}>
          <Label x={296} y={58 + n * 46} anchor="start" className="fill-navy">{n}</Label>
          <Lines x={320} y={44 + n * 46} widths={[112, n % 2 ? 84 : 98]} />
        </g>
      ))}
    </Canvas>
  );
}
