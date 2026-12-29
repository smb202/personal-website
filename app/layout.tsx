import type { Metadata } from "next";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/lib/data";

const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex" });
const sourceSerif = Source_Serif_4({ subsets: ["latin"], variable: "--font-source-serif" });

const title = `${site.name} | ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { title, description: site.description, url: site.url, siteName: site.name, locale: "en_GB", type: "website" },
  twitter: { card: "summary_large_image", title, description: site.description },
};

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plex.variable} ${sourceSerif.variable} antialiased`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="flex min-h-dvh flex-col font-sans text-[1.0625rem] leading-relaxed">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-40 focus:bg-white focus:p-3">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-8">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
