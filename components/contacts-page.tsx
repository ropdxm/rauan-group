import { company } from "@/lib/company";
import type { Content } from "@/lib/content";
import { Breadcrumbs } from "./breadcrumbs";
import { Icon } from "./icons";
import { OtherPages } from "./other-pages";
import { RequestProvider } from "./request-context";
import { RequestForm } from "./request-form";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { ContactsData } from "./structured-data";
import { TikTokLink } from "./contact-links";

export function ContactsPage({ t }: { t: Content }) {
  const { title, lead, phones, write, office, open } = t.contacts;

  return (
    <>
      <ContactsData t={t} />
      <SiteHeader t={t} current="contacts" />
      <main id="main">
        <div className="bg-ink text-white">
          <div className="shell pt-5 pb-14 sm:pt-8 sm:pb-20 lg:pt-48 lg:pb-24">
            <Breadcrumbs t={t} id="contacts" />
            <h1 className="display mt-4 text-[min(11vw,4.25rem)] leading-none lg:text-[min(5.2vw,5rem)]">
              {title[0]} <span className="inline-block text-gold">{title[1]}</span>
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-pretty">{lead}</p>

            <div className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:mt-14 lg:grid-cols-[auto_auto_minmax(0,1fr)] lg:gap-x-16">
              <Block title={phones}>
                {company.phones.map((p) => (
                  <a key={p.href} href={p.href} className="display link-quiet py-1.5 text-[min(8.4vw,2.1rem)] leading-tight tracking-normal whitespace-nowrap [word-spacing:0.08em]">
                    {p.label}
                  </a>
                ))}
              </Block>
              <Block title={write}>
                <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" className="link-quiet flex min-h-11 items-center gap-2.5">
                  <Icon name="whatsapp" className="size-6 text-gold" />
                  WhatsApp
                </a>
                <a href={`mailto:${company.email}`} className="link-quiet flex min-h-11 items-center">
                  {company.email}
                </a>
                <TikTokLink className="min-h-11" />
              </Block>
              <Block title={office}>
                <p className="py-2 text-pretty">
                  {t.place.city}, {t.place.street}
                </p>
                <a href={company.map[t.lang]} target="_blank" rel="noopener noreferrer" className="btn mt-3 gap-3 border border-white/45 hover:bg-white/15">
                  <Icon name="contacts" />
                  {open}
                </a>
              </Block>
            </div>
          </div>
        </div>
        <RequestProvider t={t}>
          <RequestForm t={t} contacts={false} />
        </RequestProvider>
        <OtherPages t={t} id="contacts" />
      </main>
      <SiteFooter t={t} current="contacts" />
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t-2 border-gold pt-4 text-xl">
      <h2 className="text-lg font-semibold text-gold">{title}</h2>
      <address className="mt-2 flex flex-col items-start not-italic">{children}</address>
    </section>
  );
}
