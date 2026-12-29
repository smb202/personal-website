import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/ui";
import { ProjectFlow } from "@/components/ProjectFlow";
import { projects } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: `${p.title} — Murodjon Berdimurodov`, description: p.summary };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <article className="mx-auto w-full max-w-3xl px-6 py-16 sm:py-24">
      <Reveal>
        <Link href="/projects" className="font-mono text-sm text-cyan-400 transition-colors hover:text-cyan-300">
          ← All projects
        </Link>
        <p className="mt-6 font-mono text-xs text-cyan-400">{p.period} · {p.sector}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">{p.title}</h1>
        <div className="mt-4 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span key={t} className="rounded-full bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-400 ring-1 ring-inset ring-white/5">
              {t}
            </span>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.04}>
        <ProjectFlow flows={p.flows} className="mt-10" />
      </Reveal>

      <Reveal delay={0.08}>
        <section className="mt-12">
          <h2 className="font-mono text-sm uppercase tracking-wider text-indigo-300">Problem</h2>
          <p className="mt-3 leading-relaxed text-zinc-300">{p.problem}</p>
        </section>
      </Reveal>

      <Reveal delay={0.12}>
        <section className="mt-10">
          <h2 className="font-mono text-sm uppercase tracking-wider text-indigo-300">Approach</h2>
          <ol className="mt-3 space-y-3">
            {p.approach.map((step, i) => (
              <li key={i} className="flex gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4">
                <span className="font-mono text-sm text-cyan-400">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-sm leading-relaxed text-zinc-300">{step}</span>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>

      <Reveal delay={0.16}>
        <section className="mt-10">
          <h2 className="font-mono text-sm uppercase tracking-wider text-indigo-300">Outcome</h2>
          <p className="mt-3 rounded-2xl border border-cyan-400/15 bg-gradient-to-br from-indigo-500/10 to-cyan-400/5 p-6 leading-relaxed text-zinc-200">
            {p.outcome}
          </p>
        </section>
      </Reveal>

      <Reveal delay={0.2}>
        <div className="mt-14 flex flex-wrap gap-3">
          <Link
            href="/#contact"
            className="rounded-full bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-indigo-400"
          >
            Discuss a similar project
          </Link>
          <Link
            href="/projects"
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-zinc-200 ring-1 ring-inset ring-white/15 transition-all hover:-translate-y-0.5 hover:bg-white/5"
          >
            More case studies
          </Link>
        </div>
      </Reveal>
    </article>
  );
}
