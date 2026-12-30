export type ScoredName = { name: string; isListed: boolean; score: number; closest: string };

const MIN_SCORE = 50;
const MAX_SCORE = 100;
const AXIS_TICKS = [50, 60, 70, 80, 90, 100];
/** Dots closer than this many points are stacked, so they stay apart on a phone. */
const MIN_GAP = 3;
const DOT_STEP_REM = 0.95;

const position = (score: number) =>
  `${((Math.max(MIN_SCORE, score) - MIN_SCORE) / (MAX_SCORE - MIN_SCORE)) * 100}%`;

type PlacedName = ScoredName & { level: number };

/** Gives each dot the lowest level where it does not touch another one. */
function stackDots(names: ScoredName[]): PlacedName[] {
  return names.reduce<PlacedName[]>((placed, entry) => {
    const at = Math.max(MIN_SCORE, entry.score);
    const taken = placed.filter((p) => Math.abs(Math.max(MIN_SCORE, p.score) - at) < MIN_GAP).map((p) => p.level);
    const level = Array.from({ length: placed.length + 1 }, (_, i) => i).find((i) => !taken.includes(i)) ?? 0;
    return [...placed, { ...entry, level }];
  }, []);
}

function DotRow({ title, names, limit }: { title: string; names: ScoredName[]; limit: number }) {
  const placed = stackDots(names);
  const levels = Math.max(...placed.map((p) => p.level)) + 1;
  return (
    <div className="border-b border-line pt-3 pb-1">
      <p className="relative bg-panel text-sm font-medium">{title}</p>
      <div className="relative mx-3" style={{ height: `${levels * DOT_STEP_REM + 0.4}rem` }}>
        {placed.map((entry) => {
          const isMistake = entry.score >= limit !== entry.isListed;
          return (
            <span
              key={entry.name}
              title={`${entry.name}, score ${entry.score}`}
              className={`absolute -translate-x-1/2 ${isMistake ? "size-2.5 rotate-45 bg-flag" : "size-3 rounded-full bg-navy"}`}
              style={{ left: position(entry.score), bottom: `${entry.level * DOT_STEP_REM + 0.2}rem` }}
            />
          );
        })}
      </div>
    </div>
  );
}

const listNames = (names: ScoredName[]) => names.map((n) => n.name).join("; ") || "none";

type StrictnessPlotProps = {
  scored: ScoredName[];
  limit: number;
  onLimitChange: (limit: number) => void;
  useStandardSpelling: boolean;
  onStandardSpellingChange: (isOn: boolean) => void;
};

/** Every test name by score, with the limit drawn across them. */
export function StrictnessPlot(props: StrictnessPlotProps) {
  const { scored, limit, onLimitChange, useStandardSpelling, onStandardSpellingChange } = props;
  const listed = scored.filter((n) => n.isListed);
  const innocent = scored.filter((n) => !n.isListed);
  const missed = listed.filter((n) => n.score < limit);
  const falseAlarms = innocent.filter((n) => n.score >= limit);
  const caught = listed.length - missed.length;
  const alarmText = `${falseAlarms.length} false ${falseAlarms.length === 1 ? "alarm" : "alarms"}`;

  return (
    <div>
      <h3 className="text-xl font-semibold">Set the limit</h3>
      <p className="mt-2 max-w-2xl">
        A low limit stops innocent customers. A high one misses people on the list. Move it and see what happens to{" "}
        {scored.length} test names.
      </p>

      <label className="mt-4 flex min-h-11 cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          checked={useStandardSpelling}
          onChange={(event) => onStandardSpellingChange(event.target.checked)}
          className="size-5 shrink-0 accent-navy"
        />
        <span>Standardise the spelling first, including Cyrillic</span>
      </label>

      <dl className="mt-5 grid max-w-md grid-cols-[auto_auto_auto] justify-between gap-x-4">
        {[
          { label: "Caught", value: `${caught} of ${listed.length}` },
          { label: "Missed", value: missed.length },
          { label: "False alarms", value: falseAlarms.length },
        ].map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse">
            <dt className="text-muted">{stat.label}</dt>
            <dd className="font-serif text-2xl font-semibold tabular-nums sm:text-3xl">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5">
        <div className="relative" aria-hidden>
          <DotRow title="On the list, spelled differently" names={listed} limit={limit} />
          <DotRow title="Innocent, but similar" names={innocent} limit={limit} />
          <div className="pointer-events-none absolute inset-x-3 inset-y-0">
            <div className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-ink" style={{ left: position(limit) }} />
          </div>
        </div>
        <label htmlFor="screening-limit" className="sr-only">Score limit</label>
        <input
          id="screening-limit"
          type="range"
          min={MIN_SCORE}
          max={MAX_SCORE}
          value={limit}
          aria-valuetext={`${limit}: ${caught} of ${listed.length} caught, ${alarmText}`}
          onChange={(event) => onLimitChange(Number(event.target.value))}
          className="range-slider"
        />
        <div aria-hidden className="relative mx-3 h-6 text-sm text-muted tabular-nums">
          {AXIS_TICKS.map((tick) => (
            <span key={tick} className="absolute -translate-x-1/2" style={{ left: position(tick) }}>
              {tick === MIN_SCORE ? `≤${tick}` : tick}
            </span>
          ))}
        </div>
      </div>
      <p className="mt-3 flex flex-wrap gap-x-6 text-sm text-muted">
        <span><span aria-hidden className="mr-2 inline-block size-2.5 rounded-full bg-navy" />Right decision</span>
        <span><span aria-hidden className="mr-2 inline-block size-2.5 rotate-45 bg-flag" />Mistake</span>
      </p>

      <div className="mt-5 min-h-18 space-y-1">
        <p><span className="font-medium">Missed:</span> {listNames(missed)}</p>
        <p><span className="font-medium">False alarms:</span> {listNames(falseAlarms)}</p>
      </div>
    </div>
  );
}
