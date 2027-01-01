import type { Metadata } from "next";
import { Commissioner, Piazzolla } from "next/font/google";
import { company } from "@/lib/company";
import type { Content, PageId } from "@/lib/content";
import { pageInfo } from "@/lib/page-info";
import { pathTo } from "@/lib/routes";
import "@/app/globals.css";

const commissioner = Commissioner({
  variable: "--font-commissioner",
  // The Kazakh letters are in cyrillic-ext. The browser fetches it only on /kz, so it is not preloaded.
  subsets: ["latin", "cyrillic"],
});

// Headings. The opsz axis gives large sizes finer details. See "display" in globals.css.
const piazzolla = Piazzolla({
  variable: "--font-piazzolla",
  axes: ["opsz"],
  subsets: ["latin", "cyrillic"],
});

/** Title, description and addresses for search engines, and the card shown when a link is shared. */
export function siteMetadata(t: Content, page?: PageId): Metadata {
  const { title, description } = page ? pageInfo(t, page).meta : t.meta;
  const url = pathTo(t.lang, page);
  const picture = !page || page === "contacts" ? { file: "home", alt: t.alts.hero } : { file: page, alt: t.alts[page] };
  const { google, yandex } = company.verification;

  return {
    metadataBase: new URL(company.url),
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ru: pathTo("ru", page), kk: pathTo("kk", page), "x-default": pathTo("ru", page) },
    },
    verification: { google: google || undefined, yandex: yandex || undefined },
    openGraph: {
      title,
      description,
      url,
      siteName: company.name,
      locale: t.lang === "ru" ? "ru_KZ" : "kk_KZ",
      type: "website",
      images: [{ url: `/og/${picture.file}.jpg`, width: 1200, height: 630, alt: picture.alt }],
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
      className={`${commissioner.variable} ${piazzolla.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
