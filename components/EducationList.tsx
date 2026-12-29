import { education } from "@/lib/data";

export function EducationList() {
  return (
    <ol className="border-t border-line">
      {education.map((e) => (
        <li key={e.school} className="grid gap-x-8 gap-y-1 border-b border-line py-6 md:grid-cols-[11rem_1fr]">
          <p className="text-muted tabular-nums">{e.period}</p>
          <div>
            <h3 className="text-xl font-semibold">{e.degree}</h3>
            <p className="mt-0.5">{e.school}</p>
            <p className="mt-2 max-w-2xl text-muted">{e.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
