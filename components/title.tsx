import { topicIds, type Content, type ServiceId, type Title as TitleText } from "@/lib/content";
import { pageInfo } from "@/lib/page-info";
import type { ServicePage } from "@/lib/pages";
import { pathTo } from "@/lib/routes";

/** A section heading. Its second part has the accent colour: gold on navy, bronze on light. It wraps as a whole. */
export function Title({ text, onDark = false, className = "" }: { text: TitleText; onDark?: boolean; className?: string }) {
  return (
    <h2 className={`heading ${className}`}>
      {text[0]} <span className={`inline-block ${onDark ? "text-gold" : "text-bronze"}`}>{text[1]}</span>
    </h2>
  );
}

/** From a section on the home page to the page of the service. */
export function MoreLink({ t, id, onDark = false }: { t: Content; id: ServiceId; onDark?: boolean }) {
  return (
    <a href={pathTo(t.lang, id)} className={`link-arrow mt-3 text-lg ${onDark ? "" : "text-bronze"}`}>
      {t.services[id].more}
    </a>
  );
}

/** From the logistics section to the pages about its parts. */
export function TopicLinks({ t }: { t: Content }) {
  return topicIds.map((id) => (
    <a key={id} href={pathTo(t.lang, id)} className="link-arrow text-lg text-bronze">
      {pageInfo(t, id).name}
    </a>
  ));
}

/** Title and text side by side. On the page of the service they come from that page. */
export function SectionHead({ t, id, page, onDark = false }: { t: Content; id: ServiceId; page?: ServicePage; onDark?: boolean }) {
  const { title, description } = page?.offer ?? t.services[id];

  return (
    <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-2">
      <Title text={title} onDark={onDark} />
      <div className="max-w-[35rem]">
        <p className={`text-lg leading-relaxed text-pretty ${onDark ? "text-white/90" : "text-ink/80"}`}>{description}</p>
        {!page && <MoreLink t={t} id={id} onDark={onDark} />}
      </div>
    </div>
  );
}
