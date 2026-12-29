"use client";

import { useEffect, useRef, useState } from "react";
import { ecbSeries } from "@/lib/ecb-series";

const HEIGHT = 300;
const PAD = { top: 16, right: 12, bottom: 28, left: 34 };
const Y_MIN = -2;
const Y_MAX = 12;
const Y_TICKS = [-2, 0, 2, 4, 6, 8, 10, 12];
const TARGET = 2;
const NARROW = 560;
const TOOLTIP_WIDTH = 190;
const LAST = ecbSeries.length - 1;

const formatMonth = (month: string) =>
  new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
const formatPct = (value: number) => `${value.toFixed(2).replace(/0$/, "").replace("-", "−")}%`;

export function InflationChart() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1000);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const plotWidth = width - PAD.left - PAD.right;
  const x = (i: number) => PAD.left + (i / LAST) * plotWidth;
  const y = (v: number) => PAD.top + ((Y_MAX - v) / (Y_MAX - Y_MIN)) * (HEIGHT - PAD.top - PAD.bottom);
  const inflationPath = ecbSeries.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.inflation).toFixed(1)}`).join("");
  // The policy rate is set in steps, so it is drawn in steps.
  const ratePath = ecbSeries.map((p, i) => (i ? `H${x(i).toFixed(1)}V${y(p.rate).toFixed(1)}` : `M${x(0)},${y(p.rate)}`)).join("");
  const years = ecbSeries
    .map((p, i) => ({ i, year: p.month.slice(0, 4), isJanuary: p.month.endsWith("-01") }))
    .filter((t) => t.isJanuary && (width > NARROW || Number(t.year) % 2 === 1));

  const pick = (clientX: number) => {
    const box = wrapRef.current?.getBoundingClientRect();
    if (!box) return;
    const ratio = (clientX - box.left - PAD.left) / plotWidth;
    setActive(Math.min(LAST, Math.max(0, Math.round(ratio * LAST))));
  };
  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    setActive((i) => Math.min(LAST, Math.max(0, (i ?? LAST) + step)));
  };

  const point = active === null ? null : ecbSeries[active];

  return (
    <figure>
      <figcaption className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <div>
          <h2 id="chart-title" className="text-2xl font-semibold">Inflation peaked at 10.6% before rates caught up</h2>
          <p className="mt-1 text-muted">Euro area, January 2019 to November 2026, per cent</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
          <li className="flex items-center gap-2">
            <span className="h-0.5 w-5 bg-series-inflation" aria-hidden />
            Inflation (HICP, year on year)
          </li>
          <li className="flex items-center gap-2">
            <span className="h-0.5 w-5 bg-series-rate" aria-hidden />
            ECB deposit rate
          </li>
        </ul>
      </figcaption>

      <div
        ref={wrapRef}
        role="slider"
        tabIndex={0}
        aria-labelledby="chart-title"
        aria-valuemin={0}
        aria-valuemax={LAST}
        aria-valuenow={active ?? LAST}
        aria-valuetext={(() => {
          const p = ecbSeries[active ?? LAST];
          return `${formatMonth(p.month)}: inflation ${formatPct(p.inflation)}, deposit rate ${formatPct(p.rate)}`;
        })()}
        onKeyDown={onKeyDown}
        onBlur={() => setActive(null)}
        onPointerMove={(e) => pick(e.clientX)}
        onPointerDown={(e) => pick(e.clientX)}
        onPointerLeave={() => setActive(null)}
        className="relative mt-5 touch-pan-y"
        style={{ height: HEIGHT }}
      >
        <svg width="100%" height={HEIGHT} viewBox={`0 0 ${width} ${HEIGHT}`} aria-hidden className="block">
          {Y_TICKS.map((t) => (
            <g key={t}>
              <line x1={PAD.left} x2={width - PAD.right} y1={y(t)} y2={y(t)} className={t === 0 ? "stroke-muted" : "stroke-line"} />
              <text x={PAD.left - 8} y={y(t) + 4} textAnchor="end" className="fill-muted text-[12px] tabular-nums">
                {String(t).replace("-", "−")}
              </text>
            </g>
          ))}
          {years.map((t) => (
            <text key={t.year} x={x(t.i)} y={HEIGHT - 6} textAnchor={t.i === 0 ? "start" : "middle"} className="fill-muted text-[12px] tabular-nums">
              {t.year}
            </text>
          ))}
          <line x1={PAD.left} x2={width - PAD.right} y1={y(TARGET)} y2={y(TARGET)} strokeWidth={1.5} strokeDasharray="6 4" className="stroke-muted" />
          <text x={PAD.left + 6} y={y(TARGET) - 7} className="fill-muted text-[12px]">ECB target 2%</text>
          <path d={ratePath} fill="none" strokeWidth={2} strokeLinejoin="round" className="stroke-series-rate" />
          <path d={inflationPath} fill="none" strokeWidth={2} strokeLinejoin="round" className="stroke-series-inflation" />
          {point && active !== null && (
            <g>
              <line x1={x(active)} x2={x(active)} y1={PAD.top} y2={HEIGHT - PAD.bottom} className="stroke-muted" />
              <circle cx={x(active)} cy={y(point.rate)} r={5} strokeWidth={2} className="fill-series-rate stroke-paper" />
              <circle cx={x(active)} cy={y(point.inflation)} r={5} strokeWidth={2} className="fill-series-inflation stroke-paper" />
            </g>
          )}
        </svg>
        {point && active !== null && (
          <div
            className="pointer-events-none absolute top-2 border border-line bg-white px-3 py-2 text-sm"
            style={{
              width: TOOLTIP_WIDTH,
              left: x(active) + 14 + TOOLTIP_WIDTH > width ? x(active) - TOOLTIP_WIDTH - 14 : x(active) + 14,
            }}
          >
            <p className="font-semibold">{formatMonth(point.month)}</p>
            <p className="flex justify-between"><span>Inflation</span><span className="tabular-nums">{formatPct(point.inflation)}</span></p>
            <p className="flex justify-between"><span>Deposit rate</span><span className="tabular-nums">{formatPct(point.rate)}</span></p>
          </div>
        )}
      </div>

      <div className="mt-4 grid gap-3 text-sm text-muted md:grid-cols-[1fr_auto]">
        <p className="max-w-2xl">
          Inflation dynamics were the subject of my research assistant work at JLU Giessen. This chart is a public-data
          example, not a result from that research. Source: ECB Data Portal, fetched 29 December 2026.
        </p>
        <details className="md:text-right">
          <summary className="text-link min-h-6 cursor-pointer">Show the data</summary>
          <div className="mt-3 max-h-72 overflow-y-auto border border-line text-left" tabIndex={0} role="region" aria-label="Chart data">
            <table className="w-full min-w-72 tabular-nums">
              <thead className="sticky top-0 bg-panel text-ink">
                <tr>
                  <th scope="col" className="px-3 py-2">Month</th>
                  <th scope="col" className="px-3 py-2 text-right">Inflation</th>
                  <th scope="col" className="px-3 py-2 text-right">Deposit rate</th>
                </tr>
              </thead>
              <tbody>
                {ecbSeries.map((p) => (
                  <tr key={p.month} className="border-t border-line">
                    <th scope="row" className="px-3 py-1 text-left font-normal">{formatMonth(p.month)}</th>
                    <td className="px-3 py-1 text-right">{formatPct(p.inflation)}</td>
                    <td className="px-3 py-1 text-right">{formatPct(p.rate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </figure>
  );
}
