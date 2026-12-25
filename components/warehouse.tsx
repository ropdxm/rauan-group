import Image from "next/image";
import type { Content } from "@/lib/content";
import { map } from "@/lib/map";
import { Icon } from "./icons";
import { RequestLink } from "./request-context";
import { Title } from "./title";

export function Warehouse({ t }: { t: Content }) {
  const { warehouse } = t.services;
  const { countries, others, route } = t.warehouse;
  const [china, kazakhstan] = countries;
  // Countries with a warehouse are gold and carry its sign. The others are where the cargo goes.
  const places = [
    { name: china.place, at: "top-[69%] left-[69%]", store: true },
    { name: kazakhstan.place, at: "top-[42.5%] left-[41%]", store: true },
    { name: others.russia, at: "top-[5%] left-[20%]" },
    { name: others.iran, at: "top-[75%] left-[31%]" },
    { name: others.iraq, at: "top-[75%] left-[10%]" },
  ];

  return (
    <section id={warehouse.id} className="bg-sand">
      <div className="shell py-14 sm:py-20 lg:py-28">
        <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-2">
          <Title text={warehouse.title} />
          <p className="max-w-[35rem] text-lg leading-relaxed text-pretty text-ink/80">{warehouse.description}</p>
        </div>

        <div className="mt-9 grid gap-3 lg:mt-14 lg:grid-cols-2 lg:gap-4">
          <div className="relative aspect-4/3 overflow-hidden bg-ink lg:aspect-auto">
            <Image
              src="/images/warehouse"
              alt={t.alts.warehouse}
              fill
              sizes="(min-width: 1024px) 60vw, 110vw"
              className="drift object-cover"
            />
          </div>

          <figure className="flex flex-col bg-ink p-5 text-white sm:p-8">
            <div className="relative my-auto">
              <svg viewBox={map.viewBox} fill="none" strokeLinecap="round" className="map w-full" aria-hidden="true">
                <g strokeWidth="6">
                  <path d={map.russia} className="stroke-white/25" />
                  <path d={map.china} className="stroke-gold" />
                  <path d={map.kazakhstan} className="stroke-gold" />
                  <path d={map.iran} className="stroke-white/50" />
                  <path d={map.iraq} className="stroke-white/80" />
                </g>
                <g className="route stroke-white" strokeWidth="3.5" strokeDasharray="1 11">
                  <path d="M523 310C500 220 400 160 269 190" />
                  <path d="M269 190C230 160 180 120 150 90" />
                  <path d="M269 190C265 250 230 310 184 340" />
                  <path d="M269 190C190 200 120 260 103 336" />
                </g>
                {[[523, 310], [269, 190], [150, 90], [184, 340], [103, 336]].map(([x, y]) => (
                  <circle key={x} cx={x} cy={y} r="7" className="fill-ink stroke-white" strokeWidth="4" />
                ))}
              </svg>
              {places.map((p) => (
                <span
                  key={p.name}
                  className={`absolute flex -translate-x-1/2 items-center gap-1.5 px-2 py-0.5 text-sm font-semibold whitespace-nowrap text-ink sm:px-3 sm:py-1 sm:text-lg ${p.at} ${p.store ? "bg-gold" : "bg-white"}`}
                >
                  {p.store && <Icon name="warehouse" className="size-4 sm:size-5" />}
                  {p.name}
                </span>
              ))}
            </div>
            <figcaption className="mt-5 text-lg leading-snug font-medium text-pretty text-white/90">{route}</figcaption>
          </figure>

          {countries.map((c) => (
            <div key={c.title} className="bg-white p-6 sm:p-8">
              <h3 className="display text-3xl leading-none sm:text-4xl">{c.title}</h3>
              <ul className="mt-6 grid gap-3">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-3 text-lg leading-snug">
                    <Icon name="check" className="mt-0.5 size-5 text-bronze" />
                    {p}
                  </li>
                ))}
              </ul>
              <RequestLink service="warehouse" values={{ country: c.place }} className="btn btn-gold mt-8">
                {warehouse.action}
              </RequestLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
