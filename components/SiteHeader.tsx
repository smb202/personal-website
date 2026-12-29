"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/data";

const NAV_LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const linkClass = (href: string) =>
    pathname.startsWith(href) ? "text-navy underline underline-offset-8" : "text-ink hover:text-navy";

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper">
      <nav aria-label="Main" className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex h-16 items-center justify-between gap-6">
          <Link href="/" onClick={() => setIsOpen(false)} className="font-serif text-lg font-semibold hover:text-navy">
            {site.name}
          </Link>
          <ul className="hidden items-center gap-8 sm:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} aria-current={pathname.startsWith(link.href) ? "page" : undefined} className={linkClass(link.href)}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="/cv.pdf" download className="bg-navy px-4 py-2 font-medium text-white transition-colors hover:bg-navy-dark active:bg-ink">
                Download CV
              </a>
            </li>
          </ul>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={isOpen}
            aria-controls="phone-menu"
            onClick={() => setIsOpen((open) => !open)}
            className="-mr-3 min-h-11 px-3 font-medium text-navy sm:hidden"
          >
            {isOpen ? "Close" : "Menu"}
          </button>
        </div>
        <ul id="phone-menu" hidden={!isOpen} className="border-t border-line pb-4 sm:hidden">
          {NAV_LINKS.map((link) => (
            <li key={link.href} className="border-b border-line">
              <Link href={link.href} onClick={() => setIsOpen(false)} className="flex min-h-12 items-center">
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a href="/cv.pdf" download className="flex min-h-12 items-center font-medium text-navy">
              Download CV (PDF)
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
