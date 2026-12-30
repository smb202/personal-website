import Image from "next/image";
import Link from "next/link";
import { CareerMap } from "@/components/CareerMap";
import { EducationList } from "@/components/EducationList";
import { InflationChart } from "@/components/InflationChart";
import { ProjectArt } from "@/components/project-art";
import { experience, projects, site } from "@/lib/data";

/** Tells search engines who this site is about. Home page only. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}/images/avatar-podium.jpg`,
  jobTitle: "Intern, Regulatory Correspondence and Compliance",
  worksFor: { "@type": "Organization", name: "Clearstream (Deutsche Börse Group)" },
  affiliation: { "@type": "CollegeOrUniversity", name: "Justus Liebig University Giessen" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Westminster International University in Tashkent" },
  knowsAbout: ["Regulatory compliance", "AML and sanctions screening", "Trade finance", "SQL", "Python", "Power BI", "Econometrics"],
  sameAs: [site.linkedin, site.github],
};

export default function Home() {
  const [lead, ...others] = projects.filter((p) => p.featured);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="grid items-end gap-10 pt-12 pb-16 md:grid-cols-[1fr_17rem] md:gap-16 md:pt-20 lg:grid-cols-[1fr_20rem]">
        <div>
          <h1 className="text-[2.6rem] leading-[1.08] font-semibold tracking-[-0.015em] sm:text-6xl lg:text-7xl">{site.headline}</h1>
          <p className="mt-7 max-w-2xl text-lg text-muted sm:text-xl">{site.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href="/projects" className="bg-navy px-6 py-3 font-medium text-white transition-colors hover:bg-navy-dark active:bg-ink">
              See the projects
            </Link>
            <a href="/cv.pdf" download className="text-link inline-flex min-h-11 items-center font-medium">Download CV</a>
          </div>
        </div>
        <Image
          src="/images/avatar-podium.jpg"
          alt={`Portrait of ${site.name}`}
          width={512}
          height={512}
          priority
          sizes="(min-width: 1024px) 20rem, (min-width: 768px) 17rem, 12rem"
          className="aspect-square w-48 object-cover md:w-full"
        />
      </section>

      <section className="border-t border-line py-12 md:py-16">
        <InflationChart />
      </section>

      <section aria-labelledby="projects" className="pt-10 md:pt-16">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="projects" className="text-3xl font-semibold sm:text-4xl">Selected projects</h2>
          <Link href="/projects" className="text-link">All {projects.length} projects</Link>
        </div>

        <article className="mt-8">
          <h3 className="text-2xl font-semibold sm:text-3xl">
            <Link href={`/projects/${lead.slug}`} className="hover:text-navy hover:underline hover:underline-offset-4">{lead.title}</Link>
          </h3>
          <p className="mt-2 text-muted">{lead.sector}, {lead.period}</p>
          <p className="mt-3 max-w-3xl">{lead.summary}</p>
          <div className="mt-6"><ProjectArt slug={lead.slug} /></div>
          <div className="mt-3 flex flex-wrap gap-x-7">
            <Link href={`/projects/${lead.slug}`} className="text-link inline-flex min-h-11 items-center font-medium">Read the AML case study</Link>
            <Link href={`/projects/${lead.slug}#payment-rule`} className="text-link inline-flex min-h-11 items-center font-medium">Try the payment rule</Link>
            <Link href={`/projects/${lead.slug}#name-screening`} className="text-link inline-flex min-h-11 items-center font-medium">Try name screening</Link>
          </div>
        </article>

        <div className="mt-14 grid gap-x-12 gap-y-10 border-t border-line pt-10 md:grid-cols-2">
          {others.map((p) => (
            <article key={p.slug}>
              <ProjectArt slug={p.slug} className="mb-6" />
              <h3 className="text-2xl font-semibold">
                <Link href={`/projects/${p.slug}`} className="hover:text-navy hover:underline hover:underline-offset-4">{p.title}</Link>
              </h3>
              <p className="mt-2 text-muted">{p.sector}, {p.period}</p>
              <p className="mt-3">{p.summary}</p>
              <p className="mt-3 text-sm text-muted">{p.tags.join(", ")}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="experience" className="pt-20 md:pt-28">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="experience" className="text-3xl font-semibold sm:text-4xl">Experience</h2>
          <Link href="/experience" className="text-link">Full experience and skills</Link>
        </div>
        <div className="mt-8"><CareerMap /></div>
        <ol className="mt-12 border-t border-line">
          {experience.map((e) => (
            <li key={e.id} className="border-b border-line">
              <Link href={`/experience#${e.id}`} className="group grid gap-x-8 py-4 md:grid-cols-[11rem_1fr_1fr] md:items-baseline">
                <span className="text-muted tabular-nums">{e.period}</span>
                <span className="font-medium group-hover:text-navy group-hover:underline group-hover:underline-offset-4">{e.role}</span>
                <span className="text-muted">{e.org}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="education" className="pt-20 md:pt-28">
        <h2 id="education" className="mb-8 text-3xl font-semibold sm:text-4xl">Education</h2>
        <EducationList />
      </section>
    </>
  );
}
