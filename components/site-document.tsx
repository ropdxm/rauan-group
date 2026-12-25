import type { Metadata } from "next";
import { Commissioner, Montserrat, Piazzolla } from "next/font/google";
import { company } from "@/lib/company";
import type { Content } from "@/lib/content";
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

export function siteMetadata({ lang, meta }: Content): Metadata {
  return {
    metadataBase: new URL(company.url),
    ...meta,
    alternates: {
      canonical: lang === "ru" ? "/" : "/kz",
      languages: { ru: "/", kk: "/kz", "x-default": "/" },
    },
    openGraph: { ...meta, locale: lang === "ru" ? "ru_KZ" : "kk_KZ", type: "website" },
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
