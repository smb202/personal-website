import { site } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer id="contact" className="mt-24 bg-navy-dark text-white sm:mt-32">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr] md:py-20">
        <div>
          <h2 className="text-3xl font-semibold sm:text-4xl">Get in touch</h2>
          <p className="mt-4 max-w-md text-lg text-white/85">
            Email is the quickest way to reach me, about a role or about one of the projects.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-6 inline-block text-lg break-all underline decoration-white/50 underline-offset-4 hover:decoration-white focus-visible:outline-white"
          >
            {site.email}
          </a>
        </div>
        <ul className="space-y-1 text-lg md:justify-self-end">
          {[
            { href: site.linkedin, label: "LinkedIn" },
            { href: site.github, label: "GitHub" },
          ].map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline decoration-white/50 underline-offset-4 hover:decoration-white focus-visible:outline-white">
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="/cv.pdf" download className="inline-flex min-h-11 items-center underline decoration-white/50 underline-offset-4 hover:decoration-white focus-visible:outline-white">
              CV (PDF)
            </a>
          </li>
        </ul>
        <p className="text-sm text-white/75 md:col-span-2">
          © {new Date().getFullYear()} {site.name}, {site.location}
        </p>
      </div>
    </footer>
  );
}
