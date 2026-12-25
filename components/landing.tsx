import { company } from "@/lib/company";
import type { Content } from "@/lib/content";
import { Hero } from "./hero";
import { Intro } from "./intro";
import { Logo } from "./logo";
import { Overview } from "./overview";
import { RequestForm } from "./request-form";
import { ServiceProvider } from "./service-context";
import { Services } from "./services";
import { SiteHeader } from "./site-header";

export function Landing({ t }: { t: Content }) {
  return (
    <>
      <SiteHeader t={t} />
      <main id="main">
        <Hero t={t} />
        <Intro t={t} />
        <Overview t={t} />
        <ServiceProvider>
          <Services t={t} />
          <RequestForm t={t} />
        </ServiceProvider>
      </main>

      <footer className="bg-ink text-white">
        <div className="shell flex flex-col gap-8 py-12 sm:py-20 md:gap-12 md:flex-row md:items-end md:justify-between">
          <div>
            <Logo className="text-3xl sm:text-4xl" />
            <p className="mt-6 text-white/75">{t.footer}</p>
          </div>
          <address className="flex flex-col items-start text-lg not-italic md:items-end lg:gap-3">
            {company.phones.map((p) => (
              <a key={p.href} href={p.href} className="link-quiet py-2 whitespace-nowrap lg:py-0">
                {p.label}
              </a>
            ))}
            <a href={`mailto:${company.email}`} className="link-quiet py-2 lg:py-0">
              {company.email}
            </a>
          </address>
        </div>
      </footer>
    </>
  );
}
