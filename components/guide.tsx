import type { Content, ServiceId } from "@/lib/content";
import type { ServicePage } from "@/lib/pages";
import { RequestLink } from "./request-context";
import { Title } from "./title";

/** Advice for the buyer: four short texts beside the heading. */
export function Guide({ t, id, page }: { t: Content; id: ServiceId; page: ServicePage }) {
  return (
    <section className="bg-sand">
      <div className="shell grid gap-x-16 gap-y-9 py-14 sm:py-20 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:py-28">
        <div className="flex flex-col items-start gap-8">
          <Title text={page.guide.title} />
          <RequestLink service={id} className="btn btn-gold max-lg:hidden">
            {t.services[id].action}
          </RequestLink>
        </div>
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:gap-y-12">
          {page.guide.items.map((item) => (
            <div key={item.title} className="border-t-2 border-gold pt-4">
              <h3 className="text-xl leading-snug font-semibold">{item.title}</h3>
              <p className="mt-2 text-lg leading-relaxed text-pretty text-ink/80">{item.text}</p>
            </div>
          ))}
        </div>
        <RequestLink service={id} className="btn btn-gold sm:justify-self-start lg:hidden">
          {t.services[id].action}
        </RequestLink>
      </div>
    </section>
  );
}

/** A comparison table. On phones each row becomes a block, and every value has its column name beside it. */
export function Comparison({ page }: { page: ServicePage }) {
  const { title, head, rows, note } = page.table;
  // With only two columns the value needs no name.
  const named = head.length > 2;

  return (
    <section className="shell py-14 sm:py-20 lg:py-28">
      <Title text={title} />
      <table className="mt-8 w-full border-t-2 border-ink text-left text-lg leading-snug max-md:block lg:mt-12">
        <thead className="max-md:hidden">
          <tr className="border-b border-ink/20 align-bottom text-base text-ink/75">
            {head.map((h) => (
              <th key={h} scope="col" className="py-4 pr-6 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="max-md:block">
          {rows.map(([name, ...cells]) => (
            <tr key={name} className="border-b border-ink/20 align-baseline max-md:block max-md:py-5">
              <th
                scope="row"
                className={`display text-2xl leading-tight tracking-[-0.015em] max-md:block md:w-1/4 md:py-5 md:pr-6 ${named ? "" : "md:w-2/5"}`}
              >
                {name}
              </th>
              {cells.map((cell, i) => (
                <td
                  key={head[i + 1]}
                  className={`text-pretty max-md:mt-2 md:py-5 md:pr-6 ${named ? "max-md:grid max-md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] max-md:gap-x-4" : "max-md:block"}`}
                >
                  {named && <span className="text-base text-ink/75 md:hidden">{head[i + 1]}</span>}
                  <span>{cell}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-6 max-w-[46rem] leading-relaxed text-pretty text-ink/75">{note}</p>
    </section>
  );
}
