import type { Content, ServiceId, TopicId } from "@/lib/content";
import { isTopic } from "@/lib/page-info";
import { pages, type ServicePage as PageText } from "@/lib/pages";
import { topics } from "@/lib/topics";
import { Customs } from "./customs";
import { Comparison, Guide } from "./guide";
import { Faq, PhoneBar } from "./help";
import { Logistics } from "./logistics";
import { OtherPages } from "./other-pages";
import { Agro, Bitumen, Polyethylene } from "./products";
import { RequestProvider } from "./request-context";
import { RequestForm } from "./request-form";
import { ServiceHero } from "./service-hero";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { ServiceData } from "./structured-data";
import { TopicOffer } from "./topic-offer";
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

/** The page of a service, or of one part of a service. */
export function ServicePage({ t, id }: { t: Content; id: ServiceId | TopicId }) {
  if (isTopic(id)) {
    const topic = topics[t.lang][id];
    return <Sections t={t} id={id} service={topic.parent} page={topic} offer={<TopicOffer t={t} page={topic} />} />;
  }
  const page = pages[t.lang][id];
  const Offer = offers[id];
  return <Sections t={t} id={id} service={id} page={page} offer={<Offer t={t} page={page} />} />;
}

function Sections({
  t,
  id,
  service,
  page,
  offer,
}: {
  t: Content;
  id: ServiceId | TopicId;
  service: ServiceId;
  page: PageText;
  offer: React.ReactNode;
}) {
  return (
    <>
      <ServiceData t={t} id={id} page={page} />
      <SiteHeader t={t} current={id} />
      <main id="main">
        <RequestProvider t={t} start={service}>
          <div>
            <ServiceHero t={t} id={id} page={page} />
            {offer}
            <Guide t={t} id={service} page={page} />
            <Comparison page={page} />
            <Faq t={t} items={page.faq} />
            <OtherPages t={t} id={id} />
            <PhoneBar t={t} />
          </div>
          <RequestForm t={t} />
        </RequestProvider>
      </main>
      <SiteFooter t={t} current={id} />
    </>
  );
}
