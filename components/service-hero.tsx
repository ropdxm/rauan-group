import Image from "next/image";
import { company } from "@/lib/company";
import type { Content, ServiceId, TopicId } from "@/lib/content";
import { pageInfo } from "@/lib/page-info";
import type { ServicePage } from "@/lib/pages";
import { Breadcrumbs } from "./breadcrumbs";
import { Icon } from "./icons";
import { RequestLink } from "./request-context";

/** The picture at the top of each page, and which part of it stays in view on phones and on wide screens. */
const pictures: Record<ServiceId | TopicId, { src: string; position: string }> = {
  bitumen: { src: "roller", position: "object-[80%_100%] lg:object-right-bottom" },
  polyethylene: { src: "polyethylene", position: "object-center" },
  agro: { src: "wheat-field", position: "object-[38%_100%] lg:object-bottom" },
  logistics: { src: "sunset", position: "object-[80%_70%]" },
  customs: { src: "customs", position: "object-[70%_60%] lg:object-[70%_0%]" },
  warehouse: { src: "warehouse", position: "object-center" },
  china: { src: "handling", position: "object-[62%_30%] lg:object-[50%_35%]" },
  railway: { src: "rail", position: "object-[60%_55%]" },
};

export function ServiceHero({ t, id, page }: { t: Content; id: ServiceId | TopicId; page: ServicePage }) {
  const { service } = pageInfo(t, id);
  const { src, position } = pictures[id];
  const [phone] = company.phones;

  return (
    <div className="relative isolate overflow-hidden bg-ink text-white">
      <div className="shell flex flex-col items-start pt-5 pb-[72vw] sm:pt-8 sm:pb-[56vw] lg:min-h-[min(max(44rem,46vw),58rem)] lg:pt-48 lg:pb-20 short:pb-[44vw]">
        <Breadcrumbs t={t} id={id} />
        <h1 className="display mt-4 max-w-[12em] text-[min(9.2vw,4.25rem)] leading-none lg:mt-auto lg:text-[min(5.2vw,5rem)]">
          {page.title[0]} <span className="inline-block text-gold">{page.title[1]}</span>
        </h1>
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-pretty">{page.lead}</p>
        <div className="mt-8 flex w-full flex-wrap gap-3">
          <RequestLink service={service} className="btn btn-gold">
            {t.services[service].action}
          </RequestLink>
          <a href={phone.href} className="btn gap-3 border border-white/45 whitespace-nowrap hover:bg-white/15">
            <Icon name="phone" />
            {phone.label}
          </a>
        </div>
      </div>

      {/* On phones the picture stands under the text. From lg up it fills the hero. */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[77vw] sm:h-[60vw] lg:inset-0 lg:h-full short:h-[47vw]">
        <Image
          src={`/images/${src}`}
          alt={t.alts[id]}
          fill
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 115vw, 105vw"
          className={`object-cover ${position}`}
        />
        <div className="absolute inset-0 bg-linear-to-b from-ink to-transparent to-32% lg:hidden" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-ink from-20% via-ink/75 via-48% to-ink/5 to-80% lg:block" />
        <div className="absolute inset-x-0 top-0 hidden h-56 bg-linear-to-b from-ink/90 to-transparent lg:block" />
      </div>
    </div>
  );
}
