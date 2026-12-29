import type { Metadata } from "next";
import Link from "next/link";
import { ProjectArt } from "@/components/project-art";
import { projectGroups, type Project } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Case studies in AML monitoring, compliance, process automation and trade finance reporting.",
};

function ProjectText({ p }: { p: Project }) {
  return (
    <>
      <h3 className="text-2xl leading-snug font-semibold sm:text-[1.7rem]">
        <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-navy group-hover:underline group-hover:underline-offset-4">
          {p.title}
        </Link>
      </h3>
      <p className="mt-2 text-muted">{p.sector}, {p.period}</p>
      <p className="mt-3 max-w-2xl">{p.summary}</p>
      <p className="mt-3 text-sm text-muted">{p.tags.join(", ")}</p>
    </>
  );
}

export default function ProjectsPage() {
  const [first, ...rest] = projectGroups;
  const [lead, second] = first.projects;

  return (
    <div className="pt-12 md:pt-20">
      <h1 className="text-4xl font-semibold sm:text-5xl">Projects</h1>
      <p className="mt-5 max-w-2xl text-lg text-muted">
        Each case study covers the problem, what I did and what changed. The AML project is a practice project on
        synthetic data. The others come from my work.
      </p>
      <nav aria-label="Project themes" className="mt-7">
        <ul className="flex flex-wrap gap-x-7 gap-y-1">
          {projectGroups.map((g) => (
            <li key={g.id}><a href={`#${g.id}`} className="text-link inline-flex min-h-11 items-center">{g.title}</a></li>
          ))}
        </ul>
      </nav>

      <section aria-labelledby={first.id} className="mt-10">
        <h2 id={first.id} className="border-t border-line pt-6 text-3xl font-semibold sm:text-4xl">{first.title}</h2>
        <article className="group relative mt-8">
          <ProjectArt slug={lead.slug} />
          <div className="mt-6"><ProjectText p={lead} /></div>
        </article>
        <article className="group relative mt-14 grid items-center gap-x-12 gap-y-6 md:grid-cols-2">
          <ProjectArt slug={second.slug} />
          <div><ProjectText p={second} /></div>
        </article>
      </section>

      {rest.map((g) => (
        <section key={g.id} aria-labelledby={g.id} className="mt-20 md:mt-24">
          <h2 id={g.id} className="border-t border-line pt-6 text-3xl font-semibold sm:text-4xl">{g.title}</h2>
          <div className="mt-8 grid gap-x-12 gap-y-14 md:grid-cols-2">
            {g.projects.map((p) => (
              <article key={p.slug} className="group relative">
                <ProjectArt slug={p.slug} className="mb-6" />
                <ProjectText p={p} />
              </article>
            ))}
          </div>
        </section>
      ))}
      <p className="mt-16 text-sm text-muted">
        The graphics are drawings that explain each project. They contain no data from any employer.
      </p>
    </div>
  );
}
