import type { Metadata } from "next";
import Link from "next/link";
import { EducationList } from "@/components/EducationList";
import { certifications, experience, languages, skills } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Regulatory compliance at Clearstream, data and reporting at FZD Global, research at JLU Giessen, and banking at Xalq Banki and Asakabank.",
};

export default function ExperiencePage() {
  return (
    <div className="pt-12 md:pt-20">
      <h1 className="text-4xl font-semibold sm:text-5xl">Experience</h1>
      <ol className="mt-12 border-t border-line">
        {experience.map((e) => (
          <li key={e.id} id={e.id} className="grid gap-x-8 gap-y-2 border-b border-line py-9 md:grid-cols-[11rem_1fr]">
            <p className="text-muted tabular-nums">{e.period}</p>
            <div className="max-w-3xl">
              <h2 className="text-2xl leading-snug font-semibold">{e.role}</h2>
              <p className="mt-1 text-muted">{e.org}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-navy">
                {e.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <section aria-labelledby="skills" className="pt-20">
        <h2 id="skills" className="text-3xl font-semibold sm:text-4xl">Skills, and where I used them</h2>
        <ul className="mt-8 grid gap-x-12 border-t border-line md:grid-cols-2">
          {skills.map((s) => (
            <li key={s.name} className="border-b border-line py-4">
              <p className="font-medium">{s.name}</p>
              <Link href={s.href} className="text-link">{s.proof}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="education" className="pt-20">
        <h2 id="education" className="mb-8 text-3xl font-semibold sm:text-4xl">Education</h2>
        <EducationList />
      </section>

      <div className="grid gap-12 pt-20 md:grid-cols-2">
        <section aria-labelledby="certifications">
          <h2 id="certifications" className="text-2xl font-semibold">Certifications</h2>
          <ul className="mt-5 space-y-3">
            {certifications.map((c) => (
              <li key={c.name}>{c.name}<span className="block text-muted">{c.issuer}</span></li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="languages">
          <h2 id="languages" className="text-2xl font-semibold">Languages</h2>
          <dl className="mt-5 space-y-3">
            {languages.map((l) => (
              <div key={l.name}><dt>{l.name}</dt><dd className="text-muted">{l.level}</dd></div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
