import { company } from "@/lib/company";
import type { Content, PageId } from "@/lib/content";
import { pageInfo, trail } from "@/lib/page-info";
import type { ServicePage } from "@/lib/pages";
import { pathTo } from "@/lib/routes";

const absolute = (path: string) => new URL(path, company.url).href;
const organization = { "@id": `${absolute("/")}#company` };

/** Countries the company works in, by their two-letter codes. */
const areaServed = ["KZ", "CN", "RU", "IR", "IQ"].map((name) => ({ "@type": "Country", name }));

/** The same facts as on the page, in the form search engines read (schema.org). Every page names the company and its office. */
function Data({ t, graph }: { t: Content; graph: object[] }) {
  const office = {
    "@type": "LocalBusiness",
    ...organization,
    name: company.name,
    description: t.meta.description,
    url: absolute("/"),
    logo: absolute("/logo.png"),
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
  };
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": [office, ...graph] }).replace(/</g, "\\u003c");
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

const breadcrumbs = (t: Content, id: PageId) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail(t, id).map(({ name, path }, i) => ({ "@type": "ListItem", position: i + 1, name, item: absolute(path) })),
});

export function HomeData({ t }: { t: Content }) {
  return (
    <Data
      t={t}
      graph={[
        { "@type": "WebSite", name: company.name, url: absolute("/"), inLanguage: ["ru", "kk"], publisher: organization },
        questions(t.faq.items),
      ]}
    />
  );
}

export function ServiceData({ t, id, page }: { t: Content; id: Exclude<PageId, "contacts">; page: ServicePage }) {
  return (
    <Data
      t={t}
      graph={[
        {
          "@type": "Service",
          name: pageInfo(t, id).name,
          description: page.meta.description,
          url: absolute(pathTo(t.lang, id)),
          image: absolute(`/og/${id}.jpg`),
          provider: organization,
          areaServed,
        },
        breadcrumbs(t, id),
        questions(page.faq),
      ]}
    />
  );
}

export function ContactsData({ t }: { t: Content }) {
  const { title, description } = t.contacts.meta;
  return (
    <Data
      t={t}
      graph={[
        { "@type": "ContactPage", name: title, description, url: absolute(pathTo(t.lang, "contacts")), mainEntity: organization },
        breadcrumbs(t, "contacts"),
      ]}
    />
  );
}
