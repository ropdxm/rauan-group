import { serviceIds, type Content, type ServiceId } from "@/lib/content";
import { pages, type ServicePage as PageText } from "@/lib/pages";
import { pathTo } from "@/lib/routes";
import { Customs } from "./customs";
import { Comparison, Guide } from "./guide";
import { Faq, PhoneBar } from "./help";
import { Icon } from "./icons";
import { Logistics } from "./logistics";
import { Agro, Bitumen, Polyethylene } from "./products";
import { RequestProvider } from "./request-context";
import { RequestForm } from "./request-form";
import { ServiceHero } from "./service-hero";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { ServiceData } from "./structured-data";
import { Title } from "./title";
import { Warehouse } from "./warehouse";

/** The goods or services themselves: the same section as on the home page, with the texts of this page. */
const offers: Record<ServiceId, React.ComponentType<{ t: Content; page?: PageText }>> = {
  bitumen: Bitumen,
  polyethylene: Polyethylene,
  agro: Agro,
  logistics: Logistics,
  customs: Customs,
  warehouse: Warehouse,
};

export function ServicePage({ t, id }: { t: Content; id: ServiceId }) {
  const page = pages[t.lang][id];
  const Offer = offers[id];

  return (
    <>
      <ServiceData t={t} id={id} page={page} />
      <SiteHeader t={t} current={id} />
      <main id="main">
        <RequestProvider t={t} start={id}>
          <div>
            <ServiceHero t={t} id={id} page={page} />
            <Offer t={t} page={page} />
            <Guide t={t} id={id} page={page} />
            <Comparison page={page} />
            <Faq t={t} items={page.faq} />
            <OtherServices t={t} id={id} />
            <PhoneBar t={t} />
          </div>
          <RequestForm t={t} />
        </RequestProvider>
      </main>
      <SiteFooter t={t} current={id} />
    </>
  );
}

function OtherServices({ t, id }: { t: Content; id: ServiceId }) {
  return (
    <section className="bg-ink text-white">
      <div className="shell py-14 sm:py-20">
        <Title text={t.page.others} onDark />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-10 lg:grid-cols-5">
          {serviceIds
            .filter((s) => s !== id)
            .map((s) => (
              <li key={s}>
                <a
                  href={pathTo(t.lang, s)}
                  className="flex h-full min-h-18 items-center gap-4 border border-white/15 bg-navy px-5 py-4 text-lg leading-tight font-semibold transition-colors duration-300 hover:border-gold lg:min-h-44 lg:flex-col lg:items-start lg:justify-between lg:p-6"
                >
                  <Icon name={s} className="size-8 text-gold lg:size-10" />
                  {t.services[s].name}
                </a>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
