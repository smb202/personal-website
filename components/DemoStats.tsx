export type DemoStat = { label: string; value: string | number };

/** Headline numbers of an interactive demo. */
export function DemoStats({ stats }: { stats: DemoStat[] }) {
  return (
    <dl className="mt-5 grid max-w-md grid-cols-[auto_auto_auto] justify-between gap-x-4">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse justify-end">
          <dt className="text-muted">{stat.label}</dt>
          <dd className="font-serif text-2xl font-semibold tabular-nums sm:text-3xl">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
