import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NameScreening } from "@/components/name-screening/NameScreening";
import { PaymentRule } from "@/components/payment-rule/PaymentRule";
import { ProjectArt } from "@/components/project-art";
import { ProjectFlow } from "@/components/ProjectFlow";
import { projects } from "@/lib/data";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const { title, summary: description } = project;
  // Shared project links get their own text and no image: the site's image shows an employer's sign.
  return {
    title,
    description,
    openGraph: { type: "article", title, description, url: `/projects/${slug}`, images: [] },
    twitter: { card: "summary", title, description, images: [] },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const isAmlProject = p.slug === "aml-transaction-monitoring-lakehouse";
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="pt-10 md:pt-14">
      <Link href="/projects" className="text-link">All projects</Link>
      <div className={isAmlProject ? "" : "grid items-center gap-x-12 gap-y-8 md:grid-cols-2"}>
        <div>
          <h1 className="mt-8 max-w-4xl text-4xl leading-tight font-semibold sm:text-5xl">{p.title}</h1>
          <p className="mt-4 text-muted">{p.sector}, {p.period}</p>
          <p className="mt-5 max-w-3xl text-lg sm:text-xl">{p.summary}</p>
        </div>
        <div className={isAmlProject ? "mt-10" : "md:mt-8"}><ProjectArt slug={p.slug} /></div>
      </div>

      <div className="mt-14 space-y-12">
        <section className="grid gap-x-8 gap-y-3 md:grid-cols-[11rem_1fr]">
          <h2 className="text-2xl font-semibold">Problem</h2>
          <p className="max-w-2xl">{p.problem}</p>
        </section>
        <section className="grid gap-x-8 gap-y-3 md:grid-cols-[11rem_minmax(0,1fr)]">
          <h2 className="text-2xl font-semibold">How it works</h2>
          <ProjectFlow flows={p.flows} />
        </section>
        <section className="grid gap-x-8 gap-y-3 md:grid-cols-[11rem_1fr]">
          <h2 className="text-2xl font-semibold">What I did</h2>
          <ul className="max-w-2xl list-disc space-y-2 pl-5 marker:text-navy">
            {p.approach.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </section>
        {p.sample && (
          <section className="grid gap-x-8 gap-y-3 md:grid-cols-[11rem_minmax(0,1fr)]">
            <h2 className="text-2xl font-semibold">Example</h2>
            <div className="min-w-0">
              <h3 className="font-sans font-semibold">{p.sample.title}</h3>
              <p className="mt-1 max-w-2xl text-muted">{p.sample.note}</p>
              <pre tabIndex={0} role="region" aria-label={p.sample.title} className="mt-4 overflow-x-auto bg-navy-dark p-5 text-sm leading-relaxed text-white">
                <code>{p.sample.code}</code>
              </pre>
            </div>
          </section>
        )}
        {isAmlProject && (
          <section aria-labelledby="payment-rule" className="grid gap-x-8 gap-y-3 md:grid-cols-[11rem_minmax(0,1fr)]">
            <h2 id="payment-rule" className="text-2xl font-semibold">Try the payment rule</h2>
            <PaymentRule />
          </section>
        )}
        {isAmlProject && (
          <section aria-labelledby="name-screening" className="grid gap-x-8 gap-y-3 md:grid-cols-[11rem_minmax(0,1fr)]">
            <h2 id="name-screening" className="text-2xl font-semibold">Try name screening</h2>
            <NameScreening />
          </section>
        )}
        <section className="grid gap-x-8 gap-y-3 md:grid-cols-[11rem_1fr]">
          <h2 className="text-2xl font-semibold">Result</h2>
          <p className="max-w-2xl">{p.outcome}</p>
        </section>
        <section className="grid gap-x-8 gap-y-3 md:grid-cols-[11rem_1fr]">
          <h2 className="text-2xl font-semibold">Tools</h2>
          <p className="max-w-2xl">{p.tags.join(", ")}</p>
        </section>
      </div>

      <p className="mt-16 border-t border-line pt-6">
        Next project: <Link href={`/projects/${next.slug}`} className="text-link font-medium">{next.title}</Link>
      </p>
    </article>
  );
}
