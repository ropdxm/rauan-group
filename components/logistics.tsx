import Image from "next/image";
import type { Content } from "@/lib/content";
import type { ServicePage } from "@/lib/pages";
import { RequestLink } from "./request-context";
import { SectionHead, TopicLinks } from "./title";

export function Logistics({ t, page }: { t: Content; page?: ServicePage }) {
  const { logistics } = t.services;

  return (
    <section id={logistics.id} className="shell py-14 sm:py-20 lg:py-28">
      <SectionHead t={t} id="logistics" page={page} />

      <div className="mt-9 lg:mt-14">
        <div className="aspect-4/3 overflow-hidden bg-ink sm:aspect-21/9">
          <Image
            src="/images/freight"
            alt={t.alts.logistics}
            width={2000}
            height={1125}
            sizes="(min-width: 1344px) 1250px, 130vw"
            className="drift size-full object-cover object-[60%_42%]"
          />
        </div>
        {/* The way of the cargo, step by step. */}
        <ol className="grid grid-cols-2 bg-ink text-white lg:grid-cols-4">
          {t.logistics.route.map((step) => (
            <li
              key={step}
              className="flex items-center gap-3 border-white/20 px-4 py-4 text-lg leading-tight font-semibold odd:border-r max-lg:nth-[-n+2]:border-b sm:px-7 sm:py-5 sm:text-xl lg:not-last:border-r"
            >
              <span className="size-2.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
              {step}
            </li>
          ))}
        </ol>
      </div>

      <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:mt-4 lg:gap-4 xl:grid-cols-4">
        {t.logistics.cards.map((c) => (
          <li key={c.title} className="flex flex-col bg-sand">
            <div className="relative aspect-16/10 overflow-hidden bg-ink">
              <Image
                // The page of the service shows the sunset at its top.
                src={`/images/${page && c.image === "sunset" ? "haul" : c.image}`}
                alt=""
                fill
                sizes="(min-width: 1280px) 35vw, (min-width: 640px) 55vw, 110vw"
                className="object-cover object-[74%_62%]"
              />
            </div>
            <div className="p-5 sm:p-6">
              <h3 className="display text-[min(1.75rem,7vw)] leading-none tracking-[-0.02em] sm:max-md:text-2xl xl:text-[min(1.95vw,1.75rem)]">{c.title}</h3>
              <p className="mt-3 text-lg leading-snug text-pretty text-ink/80">{c.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 lg:mt-10">
        <RequestLink service="logistics" className="btn btn-gold max-sm:mb-2">
          {logistics.action}
        </RequestLink>
        <TopicLinks t={t} />
      </div>
    </section>
  );
}
