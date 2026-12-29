import type { ReactNode } from "react";

/** Shared drawing rules: navy is the normal path, amber marks the thing the project is about. */
export function Canvas({ label, children, viewBox = "0 0 480 300" }: { label: string; children: ReactNode; viewBox?: string }) {
  return (
    <svg viewBox={viewBox} role="img" aria-label={label} className="block h-auto w-full">
      {children}
    </svg>
  );
}

type TextProps = { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end"; className?: string };

export function Label({ x, y, children, anchor = "middle", className = "fill-ink" }: TextProps) {
  return (
    <text x={x} y={y} textAnchor={anchor} className={`text-[17px] font-medium ${className}`}>
      {children}
    </text>
  );
}

/** Grey bars standing in for lines of writing. */
export function Lines({ x, y, widths, gap = 13 }: { x: number; y: number; widths: number[]; gap?: number }) {
  return (
    <g className="fill-line">
      {widths.map((width, i) => (
        <rect key={i} x={x} y={y + i * gap} width={width} height={5} />
      ))}
    </g>
  );
}

export function ArrowHead({ x, y, className = "fill-navy", rotate = 0 }: { x: number; y: number; className?: string; rotate?: number }) {
  return <path d="M0 0L-11 -6V6Z" transform={`translate(${x} ${y}) rotate(${rotate})`} className={className} />;
}

export function Tick({ x, y, className = "stroke-white" }: { x: number; y: number; className?: string }) {
  return <path d={`M${x - 6} ${y}l4 5l8 -10`} fill="none" strokeWidth={2.5} className={className} />;
}
