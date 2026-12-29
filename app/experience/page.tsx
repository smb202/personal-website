import type { Metadata } from "next";
import { Reveal, SectionHeading } from "@/components/ui";
import { experience, education } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experience — Murodjon Berdimurodov",
  description: "Professional experience of Murodjon Berdimurodov across regulatory compliance, financial data analytics, applied economics research, and banking — trade finance, compliance, and transaction operations.",
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16 sm:py-24">
      <SectionHeading eyebrow="Track Record" title="Experience" />
      <ol className="relative mt-12 space-y-10 border-l border-white/10 pl-8">
        {experience.map((e, i) => (
          <Reveal key={e.period} delay={i * 0.08}>
            <li className="relative">
              <span
                className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-indigo-400 to-cyan-400 ring-4 ring-[#0a0e17]"
                aria-hidden
              />
              <p className="font-mono text-xs text-cyan-400">{e.period}</p>
              <h2 className="mt-1 text-lg font-semibold text-zinc-100">{e.role}</h2>
              <p className="text-sm text-indigo-300">{e.org}</p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-400">
                {e.points.map((pt) => (
                  <li key={pt} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-600" aria-hidden />
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          </Reveal>
        ))}
      </ol>

      <div className="mt-20">
        <SectionHeading eyebrow="Background" title="Education" />
        <ol className="relative mt-12 space-y-10 border-l border-white/10 pl-8">
          {education.map((e, i) => (
            <Reveal key={e.school} delay={i * 0.08}>
              <li className="relative">
                <span
                  className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full bg-indigo-400 ring-4 ring-[#0a0e17]"
                  aria-hidden
                />
                <p className="font-mono text-xs text-cyan-400">{e.period}</p>
                <h2 className="mt-1 text-lg font-semibold text-zinc-100">{e.school}</h2>
                <p className="text-sm text-indigo-300">{e.degree}</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{e.detail}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </div>
  );
}
