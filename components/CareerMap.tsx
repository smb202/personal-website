import { detailMap, overviewMap } from "@/lib/career-map";
import { careerStops } from "@/lib/data";

/** Side of the square on the overview that the detail map enlarges. */
const DETAIL_FRAME = 74;

type MapSize = { width: number; height: number };
type MarkerProps = { map: MapSize; at: readonly [number, number]; stop: number; label?: "below" | "above" | "belowStart" };

const LABEL_POSITION = {
  below: "top-4 -translate-x-1/2",
  above: "bottom-4 -translate-x-1/2",
  belowStart: "top-4 -left-3.5",
};

function Marker({ map, at, stop, label = "below" }: MarkerProps) {
  const isCurrent = stop === careerStops.length;
  return (
    <span
      className="absolute"
      style={{ left: `${(at[0] / map.width) * 100}%`, top: `${(at[1] / map.height) * 100}%` }}
    >
      <span className={`absolute flex size-7 -translate-1/2 items-center justify-center rounded-full text-sm font-semibold text-white tabular-nums ring-2 ring-white ${isCurrent ? "bg-series-inflation" : "bg-navy"}`}>
        {stop}
      </span>
      <span className={`absolute text-sm font-semibold whitespace-nowrap ${LABEL_POSITION[label]}`}>
        {careerStops[stop - 1].place}
      </span>
    </span>
  );
}

function Outline({ map }: { map: MapSize & { land: string; focus: string; borders?: string } }) {
  return (
    <>
      <path d={map.land} className="fill-[#ccd4dc]" />
      <path d={map.focus} className="fill-[#a9b9c9]" />
      {map.borders && <path d={map.borders} fill="none" strokeWidth={2} className="stroke-paper" />}
    </>
  );
}

/** Country names on the detail map, placed by hand in map coordinates. */
const COUNTRIES = [
  { name: "Germany", x: 205, y: 55 },
  { name: "Belgium", x: 50, y: 225 },
  { name: "France", x: 130, y: 425 },
];

/** Bends the overview route upwards so it reads as a journey, not a border. */
const ROUTE_BEND = 120;

/** Where each stage of the career took place, in order. */
export function CareerMap() {
  const [frameX, frameY] = [
    (overviewMap.giessen[0] - 14) - DETAIL_FRAME / 2,
    (overviewMap.giessen[1] + 8) - DETAIL_FRAME / 2,
  ];

  return (
    <figure>
      <div className="grid gap-4 md:grid-cols-[2.174fr_1fr]" aria-hidden>
        <div className="relative overflow-hidden bg-panel">
          <svg viewBox={`0 0 ${overviewMap.width} ${overviewMap.height}`} className="block h-auto w-full">
            <Outline map={overviewMap} />
            <path d={`M${overviewMap.tashkent}Q${(overviewMap.tashkent[0] + overviewMap.giessen[0]) / 2} ${overviewMap.giessen[1] - ROUTE_BEND} ${frameX + DETAIL_FRAME} ${overviewMap.giessen[1]}`} fill="none" strokeWidth={2} vectorEffect="non-scaling-stroke" strokeDasharray="7 5" className="stroke-navy" />
            <rect x={frameX} y={frameY} width={DETAIL_FRAME} height={DETAIL_FRAME} strokeWidth={2} vectorEffect="non-scaling-stroke" className="fill-navy/10 stroke-navy" />
          </svg>
          <Marker map={overviewMap} at={overviewMap.tashkent} stop={1} />
        </div>
        <div className="relative overflow-hidden border-2 border-navy bg-panel">
          <svg viewBox={`0 0 ${detailMap.width} ${detailMap.height}`} className="block h-auto w-full">
            <Outline map={detailMap} />
            <path
              d={`M${detailMap.giessen}L${detailMap.heidelberg}L${detailMap.luxembourg}`}
              fill="none" strokeWidth={2} vectorEffect="non-scaling-stroke" strokeDasharray="7 5" className="stroke-navy"
            />
          </svg>
          {COUNTRIES.map((c) => (
            <span
              key={c.name}
              className="absolute -translate-1/2 text-xs text-ink/75"
              style={{ left: `${(c.x / detailMap.width) * 100}%`, top: `${(c.y / detailMap.height) * 100}%` }}
            >
              {c.name}
            </span>
          ))}
          <Marker map={detailMap} at={detailMap.giessen} stop={2} label="above" />
          <Marker map={detailMap} at={detailMap.heidelberg} stop={3} />
          <Marker map={detailMap} at={detailMap.luxembourg} stop={4} label="belowStart" />
        </div>
      </div>
      <figcaption className="sr-only">Career map from Tashkent to Giessen, Heidelberg and Luxembourg</figcaption>
      <ol className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
        {careerStops.map((stop, i) => (
          <li key={stop.place}>
            <p className="font-serif text-xl font-semibold">
              <span aria-hidden>{i + 1}. </span>{stop.place}
            </p>
            <p className="text-muted tabular-nums">{stop.years}</p>
            <p className="mt-1">{stop.text}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
