"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { ProjectFlowPreview } from "@/components/ProjectFlow";
import { site, tickerStats, type Project } from "@/lib/data";

/* ---------- motion helpers ---------- */

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.21, 0.65, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- nav ---------- */

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-[#0a0e17]/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-semibold tracking-tight text-zinc-100 transition-colors hover:text-cyan-300"
        >
          {site.shortName}
          <span className="ml-2 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 sm:inline">
            fin·data·econ
          </span>
        </Link>
        <ul className="hidden gap-6 text-sm text-zinc-400 sm:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="group relative transition-colors hover:text-zinc-100">
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-cyan-400 transition-all duration-300 group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/#contact"
          className="rounded-full bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300 ring-1 ring-inset ring-indigo-400/30 transition-all hover:scale-105 hover:bg-indigo-500/20"
        >
          Get in touch
        </Link>
      </nav>
    </header>
  );
}

/* ---------- footer ---------- */

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5 py-10 text-center text-sm text-zinc-500">
      <ul className="mb-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-zinc-400">
        {navLinks.slice(1).map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="transition-colors hover:text-cyan-300">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <p>© {new Date().getFullYear()} {site.name} · Giessen, Germany</p>
      <p className="mt-2 text-xs italic tracking-wide text-zinc-600">
        Vibecoded with curiosity &amp; Claude
      </p>
    </footer>
  );
}

/* ---------- section heading ---------- */

export function SectionHeading({
  eyebrow,
  title,
  action,
}: {
  eyebrow: string;
  title: string;
  action?: { href: string; label: string };
}) {
  return (
    <Reveal className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="font-mono text-sm text-cyan-400">
          <span className="mr-2 text-zinc-600">›</span>
          {eyebrow}
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">{title}</h2>
      </div>
      {action && (
        <Link
          href={action.href}
          className="text-sm font-medium text-indigo-300 transition-colors hover:text-indigo-200"
        >
          {action.label} →
        </Link>
      )}
    </Reveal>
  );
}

/* ---------- rotating subtitle ---------- */

export function RotatingSubtitle({ className = "" }: { className?: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % site.subtitles.length), 2800);
    return () => clearInterval(id);
  }, []);
  return (
    <p className={className}>
      <span aria-live="polite">{site.subtitles[i]}</span>
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-0.5 animate-pulse bg-cyan-400 align-middle"
      />
    </p>
  );
}

/* ---------- ticker ---------- */

export function StatTicker() {
  const items = [...tickerStats, ...tickerStats];
  return (
    <div className="relative overflow-hidden border-y border-white/5 bg-white/[0.02]">
      <div className="ticker-track flex w-max items-center gap-10 px-6 py-2.5">
        {items.map((s, i) => (
          <span key={i} className="flex items-center gap-2 whitespace-nowrap font-mono text-[11px] tracking-wider">
            <span className={s.delta === "▲" ? "text-cyan-400" : "text-indigo-400"}>{s.delta}</span>
            <span className="text-zinc-500">{s.label}</span>
            <span className="text-zinc-200">{s.value}</span>
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0a0e17] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0a0e17] to-transparent" />
    </div>
  );
}

/* ---------- project card ---------- */

export function ProjectCard({ p, index }: { p: Project; index: number }) {
  return (
    <Reveal delay={index * 0.08} className="flex h-full flex-col">
      <Link
        href={`/projects/${p.slug}`}
        className="group flex h-full flex-col rounded-2xl border border-white/5 bg-white/[0.03] p-6 transition-all hover:-translate-y-1 hover:border-cyan-400/20 hover:bg-white/[0.05] hover:shadow-lg hover:shadow-indigo-500/10"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-xs text-cyan-400">{p.period}</p>
            <h3 className="mt-1 font-semibold text-zinc-100">{p.title}</h3>
            <p className="text-xs text-indigo-300">{p.sector}</p>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] ring-1 ring-white/5 transition-colors group-hover:bg-cyan-400/10">
            <ArrowUpRight className="h-4 w-4 text-cyan-300" aria-hidden />
          </div>
        </div>
        <ProjectFlowPreview flow={p.flows[p.flows.length - 1]} />
        <p className="mt-4 flex-1 text-sm leading-relaxed text-zinc-400">{p.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-400 ring-1 ring-inset ring-white/5"
            >
              {t}
            </span>
          ))}
        </div>
        <p className="mt-5 text-sm font-medium text-indigo-300 transition-colors group-hover:text-indigo-200">
          Read case study →
        </p>
      </Link>
    </Reveal>
  );
}

/* ---------- floating CV button ---------- */

export function CVButton() {
  return (
    <a
      href="/cv.pdf"
      download
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 ring-1 ring-inset ring-white/10 backdrop-blur transition-colors hover:bg-indigo-400"
      aria-label="Download CV (PDF)"
    >
      <Download size={16} aria-hidden />
      <span className="hidden sm:inline">Download CV</span>
      <span className="sm:hidden">CV</span>
    </a>
  );
}
