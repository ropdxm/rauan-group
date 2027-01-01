import Image from "next/image";
import type { Content } from "@/lib/content";
import type { TopicPage } from "@/lib/topics";
import { Process } from "./help";
import { SectionHead } from "./title";

/** What the company does on this page: numbered steps, or a list beside a picture. */
export function TopicOffer({ t, page }: { t: Content; page: TopicPage }) {
  const { title, description, items, ordered } = page.offer;
  if (ordered) return <Process title={title} text={description} steps={items} />;

  return (
    <section className="shell py-14 sm:py-20 lg:py-28">
      <SectionHead t={t} id={page.parent} page={page} />
      <div className="mt-9 grid gap-x-16 gap-y-8 lg:mt-14 lg:grid-cols-2">
        <div className="relative min-h-72 overflow-hidden bg-ink sm:min-h-96">
          <Image src="/images/handling" alt="" fill sizes="(min-width: 1024px) 60vw, 120vw" className="drift object-cover" />
        </div>
        <ul className="border-t-2 border-ink">
          {items.map((item) => (
            <li key={item.title} className="border-b border-ink/20 py-5">
              <h3 className="display text-2xl leading-tight tracking-[-0.015em] sm:text-[1.75rem]">{item.title}</h3>
              <p className="mt-0.5 text-lg leading-snug text-pretty text-ink/80">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
