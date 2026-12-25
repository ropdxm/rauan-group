import { CompanyDetails } from "@/components/company-details";
import { Directions } from "@/components/directions";
import { Hero } from "@/components/hero";
import { Intro } from "@/components/intro";
import { Logo } from "@/components/logo";
import { RequestForm } from "@/components/request-form";
import { ServiceProvider } from "@/components/service-context";
import { company } from "@/lib/company";

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <Intro />
        <ServiceProvider>
          <Directions />
          <RequestForm />
        </ServiceProvider>
        <CompanyDetails />
      </main>

      <footer className="bg-ink text-white">
        <div className="shell flex flex-col gap-12 py-16 sm:py-20 md:flex-row md:items-end md:justify-between">
          <div>
            <Logo className="text-3xl sm:text-4xl" />
            <p className="mt-6 text-white/75">Группа компаний, Туркестанская область</p>
          </div>
          <address className="flex flex-col gap-3 text-lg not-italic md:items-end">
            {company.phones.map((p) => (
              <a key={p.href} href={p.href} className="link-quiet whitespace-nowrap">
                {p.label}
              </a>
            ))}
            <a href={`mailto:${company.email}`} className="link-quiet">
              {company.email}
            </a>
          </address>
        </div>
      </footer>
    </>
  );
}
