import { ArrowHead, Canvas } from "./primitives";

const SENDERS = [40, 80, 120, 160, 200];
const CHAIN = [
  [30, 180], [85, 70], [140, 160], [195, 60], [250, 130],
] as const;
/** Example amounts only, to show payments sitting just under a limit. */
const DEPOSITS = [38, 118, 122, 114, 62, 120];
const LIMIT_Y = 72;
const BASE_Y = 200;

function Smurfing() {
  return (
    <Canvas viewBox="0 0 280 240" label="Five people each send a small amount that ends up in one account">
      {SENDERS.map((y) => (
        <g key={y}>
          <path d={`M58 ${y}C130 ${y} 140 120 206 120`} fill="none" strokeWidth={2} className="stroke-white/50" />
          <circle cx={46} cy={y} r={11} className="fill-white" />
        </g>
      ))}
      <ArrowHead x={212} y={120} className="fill-flag" />
      <circle cx={236} cy={120} r={24} className="fill-flag" />
    </Canvas>
  );
}

function Layering() {
  return (
    <Canvas viewBox="0 0 280 240" label="Money passes through a chain of accounts before it reaches the last one">
      <polyline points={CHAIN.map((p) => p.join(",")).join(" ")} fill="none" strokeWidth={2} className="stroke-white/50" />
      {CHAIN.map(([x, y], i) => (
        <circle key={x} cx={x} cy={y} r={i === CHAIN.length - 1 ? 20 : 13} className={i === CHAIN.length - 1 ? "fill-flag" : "fill-white"} />
      ))}
    </Canvas>
  );
}

function Structuring() {
  return (
    <Canvas viewBox="0 0 280 240" label="Several payments sit just under the reporting limit">
      <line x1={16} x2={264} y1={BASE_Y} y2={BASE_Y} className="stroke-white/50" />
      {DEPOSITS.map((height, i) => (
        <rect key={i} x={26 + i * 40} y={BASE_Y - height} width={24} height={height} className={height > 100 ? "fill-flag" : "fill-white"} />
      ))}
      <line x1={16} x2={264} y1={LIMIT_Y} y2={LIMIT_Y} strokeWidth={1.5} strokeDasharray="6 4" className="stroke-white" />
      <text x={16} y={LIMIT_Y - 10} className="fill-white text-[15px]">Reporting limit</text>
    </Canvas>
  );
}

const PATTERNS = [
  { name: "Smurfing", text: "Many people pay in small amounts that end up in one account.", Art: Smurfing },
  { name: "Layering", text: "Money moves through a chain of accounts to hide where it came from.", Art: Layering },
  { name: "Structuring", text: "Payments are kept just under the limit that would trigger a report.", Art: Structuring },
];

/** The three laundering patterns the AML project looks for. */
export function AmlTypologies() {
  return (
    <figure className="bg-navy-dark p-5 text-white sm:p-8">
      <ul className="grid gap-8 md:grid-cols-3">
        {PATTERNS.map(({ name, text, Art }) => (
          <li key={name}>
            <div className="mx-auto max-w-72 md:max-w-none"><Art /></div>
            <p className="mt-3 font-semibold">{name}</p>
            <p className="mt-1 text-white/80">{text}</p>
          </li>
        ))}
      </ul>
      <figcaption className="mt-6 text-sm text-white/75">
        The three patterns the project looks for. Amber marks what gets flagged. Drawn examples, not project output.
      </figcaption>
    </figure>
  );
}
