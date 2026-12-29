import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { SiteHeader, SiteFooter, CVButton } from "@/components/ui";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} — ${site.role}`,
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}/images/avatar-podium.jpg`,
  jobTitle: site.role,
  worksFor: { "@type": "Organization", name: "Clearstream (Deutsche Börse Group)" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Justus Liebig University Giessen" },
    { "@type": "CollegeOrUniversity", name: "Westminster International University in Tashkent" },
  ],
  knowsAbout: [
    "Financial Data Analysis",
    "SQL",
    "Python",
    "Power BI",
    "dbt",
    "Econometrics",
    "Trade Finance",
    "Banking Compliance",
  ],
  sameAs: [site.linkedin, site.github],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-[#0a0e17] text-zinc-100">
        <div className="relative flex flex-1 flex-col">
          {/* ambient glows — unchanged from the existing design language */}
          <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden" aria-hidden>
            <div className="absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-cyan-500/10 blur-3xl" />
          </div>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CVButton />
        </div>
      </body>
    </html>
  );
}
