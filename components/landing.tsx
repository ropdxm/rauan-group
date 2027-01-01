import type { Content } from "@/lib/content";
import { Customs } from "./customs";
import { Faq, PhoneBar, Process } from "./help";
import { Hero } from "./hero";
import { Logistics } from "./logistics";
import { Overview } from "./overview";
import { Agro, Bitumen, Polyethylene } from "./products";
import { RequestProvider } from "./request-context";
import { RequestForm } from "./request-form";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { HomeData } from "./structured-data";
import { Warehouse } from "./warehouse";

export function Landing({ t }: { t: Content }) {
  return (
    <>
      <HomeData t={t} />
      <SiteHeader t={t} />
      <main id="main">
        <RequestProvider t={t}>
          <div>
            <Hero t={t} />
            <Overview t={t} />
            <Bitumen t={t} />
            <Polyethylene t={t} />
            <Agro t={t} />
            <Logistics t={t} />
            <Customs t={t} />
            <Warehouse t={t} />
            <Process {...t.process} />
            <Faq t={t} />
            <PhoneBar t={t} />
          </div>
          <RequestForm t={t} />
        </RequestProvider>
      </main>
      <SiteFooter t={t} />
    </>
  );
}
