import type { Metadata } from "next";
import { SectionHeading, ProjectCard } from "@/components/ui";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects — Murodjon Berdimurodov",
  description: "Case studies in banking digitalization, compliance optimization, and trade finance analytics.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-24">
      <SectionHeading eyebrow="Case Studies" title="Projects" />
      <p className="mt-4 max-w-2xl text-zinc-400">
        Work at the intersection of banking operations and data — each project below links to a
        full case study: the problem, the approach, and what changed.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} p={p} index={i} />
        ))}
      </div>
    </div>
  );
}
