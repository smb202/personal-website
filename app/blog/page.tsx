import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Blog — Murodjon Berdimurodov",
  description: "Notes on financial data analytics, econometrics, and moving from banking into data.",
};

export default function BlogPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16 sm:py-24">
      <SectionHeading eyebrow="Notes" title="Blog" />
      <Reveal delay={0.08}>
        <div className="mt-10 rounded-2xl border border-white/5 bg-white/[0.03] p-10 text-center">
          <p className="font-mono text-sm text-cyan-400">// first post in progress</p>
          <h2 className="mt-3 text-xl font-semibold text-zinc-100">
            From Banking Operations to Data Analytics
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
            Writing on econometrics, financial data pipelines, and what banking domain knowledge
            adds to analytics work. Until then, the case studies are the best place to start.
          </p>
          <Link
            href="/projects"
            className="mt-6 inline-block rounded-full bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-indigo-400"
          >
            Read the case studies
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
