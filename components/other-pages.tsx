import { serviceIds, topicIds, type Content, type PageId } from "@/lib/content";
import { pageInfo } from "@/lib/page-info";
import { pathTo } from "@/lib/routes";
import { Icon } from "./icons";
import { Title } from "./title";

const all: PageId[] = [...serviceIds, ...topicIds, "contacts"];

/** Cards that lead to every other page. */
export function OtherPages({ t, id }: { t: Content; id: PageId }) {
  return (
    <section className="bg-ink text-white">
      <div className="shell py-14 sm:py-20">
        <Title text={id === "contacts" ? t.page.all : t.page.others} onDark />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {all
            .filter((p) => p !== id)
            .map((p) => (
              <li key={p}>
                <a
                  href={pathTo(t.lang, p)}
                  className={`flex h-full min-h-18 items-center gap-4 border px-5 py-4 text-lg leading-tight font-semibold transition-colors duration-300 lg:min-h-40 lg:flex-col lg:items-start lg:justify-between lg:p-6 ${
                    p === "contacts" ? "border-gold bg-gold text-ink hover:bg-[#f3d3a0]" : "border-white/15 bg-navy hover:border-gold"
                  }`}
                >
                  <Icon name={p} className={`size-8 lg:size-10 ${p === "contacts" ? "" : "text-gold"}`} />
                  {pageInfo(t, p).name}
                </a>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
