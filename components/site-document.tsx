import type { Metadata } from "next";
import { Commissioner, Montserrat, Piazzolla } from "next/font/google";
import { company } from "@/lib/company";
import type { Content, ServiceId } from "@/lib/content";
import { pages } from "@/lib/pages";
import { pathTo } from "@/lib/routes";
import "@/app/globals.css";

const commissioner = Commissioner({
  variable: "--font-commissioner",
  // cyrillic-ext carries the Kazakh letters.
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});

// Headings. The opsz axis gives large sizes finer details. See "display" in globals.css.
const piazzolla = Piazzolla({
  variable: "--font-piazzolla",
  axes: ["opsz"],
  // The Kazakh letters are in cyrillic-ext. The browser fetches it only on /kz, so it is not preloaded.
  subsets: ["latin", "cyrillic"],
});

// Only for the logo: the face closest to the lettering on the company banner.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

/** Title, description and addresses for search engines, and the card shown when a link is shared. */
export function siteMetadata(t: Content, service?: ServiceId): Metadata {
  const { title, description } = service ? pages[t.lang][service].meta : t.meta;
  const url = pathTo(t.lang, service);

  return {
    metadataBase: new URL(company.url),
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ru: pathTo("ru", service), kk: pathTo("kk", service), "x-default": pathTo("ru", service) },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: company.name,
      locale: t.lang === "ru" ? "ru_KZ" : "kk_KZ",
      type: "website",
      images: [{ url: `/og/${service ?? "home"}.jpg`, width: 1200, height: 630, alt: t.alts[service ?? "hero"] }],
    },
    twitter: { card: "summary_large_image" },
  };
}

/** The html shell. Each language has its own root layout, so <html lang> is right in both. */
export function SiteDocument({ lang, children }: { lang: string; children: React.ReactNode }) {
  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      className={`${commissioner.variable} ${piazzolla.variable} ${montserrat.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
