import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description: "Case studies in AML monitoring, compliance, process automation and trade finance reporting.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-12 md:pt-20">
      <h1 className="text-4xl font-semibold sm:text-5xl">Projects</h1>
      <p className="mt-5 max-w-2xl text-lg text-muted">
        Each one covers the problem, what I did and what changed. The first is a practice project on synthetic data.
        The others come from my work.
      </p>
      <ol className="mt-12 border-t border-line">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link href={`/projects/${p.slug}`} className="group grid gap-x-8 gap-y-2 border-b border-line py-7 md:grid-cols-[11rem_1fr]">
              <span className="text-muted tabular-nums">{p.period}</span>
              <span className="block max-w-3xl">
                <span className="block font-serif text-2xl leading-snug font-semibold group-hover:text-navy group-hover:underline group-hover:underline-offset-4">{p.title}</span>
                <span className="mt-1 block text-muted">{p.sector}</span>
                <span className="mt-3 block">{p.summary}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
