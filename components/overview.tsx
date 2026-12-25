import Image from "next/image";
import { serviceIds, type Content, type ServiceId } from "@/lib/content";
import { pathTo } from "@/lib/routes";
import { Title } from "./title";

const images: Record<ServiceId, string> = {
  bitumen: "bitumen-close",
  polyethylene: "polyethylene",
  agro: "wheat",
  logistics: "truck-front",
  customs: "customs-post",
  warehouse: "warehouse",
};

/** All six services as cards, each with a picture and a link to its page. */
export function Overview({ t }: { t: Content }) {
  return (
    <section id="services" className="bg-ink text-white">
      <div className="shell py-14 sm:py-20 lg:py-28">
        <Title text={t.overview.title} onDark className="max-w-[12em]" />
        <ul className="mt-9 grid gap-3 md:grid-cols-2 lg:mt-14 lg:gap-4">
          {serviceIds.map((id) => (
            <li key={id}>
              <a
                href={pathTo(t.lang, id)}
                className="group flex h-full min-h-36 border border-white/15 bg-navy transition-colors duration-300 hover:border-gold focus-visible:outline-gold sm:min-h-52"
              >
                <span className="relative w-28 shrink-0 overflow-hidden max-[359px]:w-24 sm:w-[38%]">
                  <Image
                    src={`/images/${images[id]}`}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 30vw, 60vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </span>
                <span className="flex min-w-0 flex-1 flex-col p-4 sm:p-6 lg:p-7">
                  <span className="display text-[min(1.45rem,5.7vw)] leading-[1.05] tracking-[-0.02em] sm:text-3xl md:text-[min(2.6vw,1.875rem)]">{t.services[id].name}</span>
                  <span className="mt-2 leading-snug text-pretty text-white/80 sm:mt-3 sm:text-lg">{t.services[id].summary}</span>
                  <span className="mt-auto pt-3 font-semibold text-gold sm:text-lg">
                    {t.overview.more} <span aria-hidden="true">→</span>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
