import { company } from "@/lib/company";
import type { Content, ServiceId } from "@/lib/content";
import type { ServicePage } from "@/lib/pages";
import { pathTo } from "@/lib/routes";

const absolute = (path: string) => new URL(path, company.url).href;
const organization = { "@id": `${absolute("/")}#company` };

/** Countries the company works in, by their two-letter codes. */
const areaServed = ["KZ", "CN", "RU", "IR", "IQ"].map((name) => ({ "@type": "Country", name }));

/** The same facts as on the page, in the form search engines read (schema.org). */
function Data({ graph }: { graph: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

const questions = (items: { title: string; text: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((q) => ({
    "@type": "Question",
    name: q.title,
    acceptedAnswer: { "@type": "Answer", text: q.text },
  })),
});

export function HomeData({ t }: { t: Content }) {
  return (
    <Data
      graph={[
        {
          "@type": "Organization",
          ...organization,
          name: company.name,
          description: t.meta.description,
          url: absolute("/"),
          image: absolute("/og/home.jpg"),
          email: company.email,
          telephone: company.phones.map((p) => p.href.replace("tel:", "")),
          address: {
            "@type": "PostalAddress",
            addressCountry: "KZ",
            addressLocality: t.place.city,
            streetAddress: t.place.street.replace(/\u00a0/g, " "),
          },
          hasMap: company.map[t.lang],
          sameAs: [company.tiktok],
          areaServed,
        },
        { "@type": "WebSite", name: company.name, url: absolute("/"), inLanguage: ["ru", "kk"], publisher: organization },
        questions(t.faq.items),
      ]}
    />
  );
}

export function ServiceData({ t, id, page }: { t: Content; id: ServiceId; page: ServicePage }) {
  const { name } = t.services[id];
  const url = absolute(pathTo(t.lang, id));

  return (
    <Data
      graph={[
        { "@type": "Organization", ...organization, name: company.name, url: absolute("/") },
        {
          "@type": "Service",
          name,
          description: page.meta.description,
          url,
          image: absolute(`/og/${id}.jpg`),
          provider: organization,
          areaServed,
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: t.page.home, item: absolute(pathTo(t.lang)) },
            { "@type": "ListItem", position: 2, name, item: url },
          ],
        },
        questions(page.faq),
      ]}
    />
  );
}
