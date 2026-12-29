import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import HeroSurface from "@/components/HeroSurfaceLoader";
import {
  Reveal,
  SectionHeading,
  RotatingSubtitle,
  StatTicker,
  ProjectCard,
} from "@/components/ui";
import { site, projects, skills, certifications, languages, education } from "@/lib/data";


export default function Home() {
  return (
    <>
      {/* ───────────── hero: 3D econometric surface ───────────── */}
      <section id="about" className="relative overflow-hidden">
        <div className="chart-grid absolute inset-0 -z-10" aria-hidden />
        <HeroSurface />
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-24 sm:grid-cols-[1fr_auto] sm:py-32">
          <div>
            <Reveal>
              <p className="mb-3 font-mono text-sm text-cyan-400">
                <span className="mr-2 text-zinc-600">$</span>Hi, I&apos;m
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-zinc-50 sm:text-6xl">
                {site.name}
              </h1>
              <RotatingSubtitle className="mt-3 text-lg font-medium text-indigo-300" />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-2xl leading-relaxed text-zinc-400">{site.intro}</p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/projects"
                  className="rounded-full bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-indigo-400 hover:shadow-lg hover:shadow-indigo-500/30"
                >
                  View projects
                </Link>
                <a
                  href="/cv.pdf"
                  download
                  className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-zinc-200 ring-1 ring-inset ring-white/15 transition-all hover:-translate-y-0.5 hover:bg-white/5"
                >
                  <Download size={15} aria-hidden />
                  Download CV
                </a>
                <Link
                  href="/#contact"
                  className="rounded-full px-5 py-2.5 text-sm font-semibold text-zinc-200 ring-1 ring-inset ring-white/15 transition-all hover:-translate-y-0.5 hover:bg-white/5"
                >
                  Contact me
                </Link>
              </div>
              <p className="mt-6 font-mono text-xs uppercase tracking-wider text-zinc-500">
                {site.location} · {site.languages}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="flex justify-center sm:justify-end">
            <div className="relative h-48 w-48 sm:h-60 sm:w-60">
              <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-indigo-500/40 to-cyan-400/30 blur-xl" aria-hidden />
              <svg className="absolute -inset-5 h-[calc(100%+2.5rem)] w-[calc(100%+2.5rem)] animate-[spin_40s_linear_infinite] opacity-40" aria-hidden>
                <circle cx="50%" cy="50%" r="47%" fill="none" stroke="url(#ring)" strokeWidth="1.5" strokeDasharray="2 8" />
                <defs>
                  <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#818cf8" />
                    <stop offset="100%" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
              </svg>
              <Image
                src="/images/avatar-podium.jpg"
                alt={`Portrait of ${site.name}`}
                width={512}
                height={512}
                priority
                className="relative aspect-square h-full w-full rounded-full object-cover object-center ring-1 ring-white/10"
              />
            </div>
          </Reveal>
        </div>
        <StatTicker />
      </section>

      <div className="mx-auto w-full max-w-6xl px-6">
        {/* ───────────── projects ───────────── */}
        <section id="projects" className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured Projects"
            action={{ href: "/projects", label: "View all projects" }}
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {projects.filter((p) => p.featured).map((p, i) => (
              <ProjectCard key={p.slug} p={p} index={i} />
            ))}
          </div>
        </section>

        {/* ───────────── skills ───────────── */}
        <section id="skills" className="py-16 sm:py-20">
          <SectionHeading eyebrow="Toolkit" title="Skills & Core Competencies" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((g, i) => (
              <Reveal key={g.group} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-white/5 bg-white/[0.03] p-6 transition-colors hover:border-white/15 hover:bg-white/[0.05]">
                  <h3 className="font-semibold text-zinc-100">{g.group}</h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
                    {g.items.map((s) => (
                      <li key={s} className="flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400" aria-hidden />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-white/5 bg-white/[0.03] p-6 transition-colors hover:border-white/15 hover:bg-white/[0.05]">
                <h3 className="font-semibold text-zinc-100">Certifications</h3>
                <ul className="mt-4 space-y-2 text-sm text-zinc-400">
                  {certifications.map((c) => (
                    <li key={c} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" aria-hidden />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-2xl border border-white/5 bg-white/[0.03] p-6 transition-colors hover:border-white/15 hover:bg-white/[0.05]">
                <h3 className="font-semibold text-zinc-100">Languages</h3>
                <ul className="mt-4 space-y-2 text-sm text-zinc-400">
                  {languages.map((l) => (
                    <li key={l} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" aria-hidden />
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ───────────── education ───────────── */}
        <section id="education" className="py-16 sm:py-20">
          <SectionHeading eyebrow="Background" title="Education" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {education.map((e, i) => (
              <Reveal key={e.school} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-white/5 bg-white/[0.03] p-6 transition-colors hover:border-white/15 hover:bg-white/[0.05]">
                  <span className="font-mono text-xs text-cyan-400">{e.period}</span>
                  <h3 className="mt-1 font-semibold text-zinc-100">{e.school}</h3>
                  <p className="mt-1 text-sm text-indigo-300">{e.degree}</p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{e.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ───────────── contact ───────────── */}
        <section id="contact" className="py-20 sm:py-28">
          <Reveal>
            <div className="rounded-3xl border border-white/5 bg-gradient-to-br from-indigo-500/10 to-cyan-400/5 p-10 text-center sm:p-16">
              <h2 className="text-3xl font-bold tracking-tight text-zinc-50">Let&apos;s connect</h2>
              <p className="mx-auto mt-3 max-w-xl text-zinc-400">
                I help financial institutions turn raw data into strategic decisions. Let&apos;s talk
                about what that looks like at your organization.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={`mailto:${site.email}`}
                  className="rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-indigo-400 hover:shadow-lg hover:shadow-indigo-500/30"
                >
                  {site.email}
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full px-6 py-3 text-sm font-semibold text-zinc-200 ring-1 ring-inset ring-white/15 transition-all hover:-translate-y-0.5 hover:bg-white/5"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full px-6 py-3 text-sm font-semibold text-zinc-200 ring-1 ring-inset ring-white/15 transition-all hover:-translate-y-0.5 hover:bg-white/5"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </>
  );
}
