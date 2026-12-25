import Image from "next/image";
import type { Content } from "@/lib/content";
import type { ServicePage } from "@/lib/pages";
import { pathTo } from "@/lib/routes";
import { Icon } from "./icons";
import { RequestLink } from "./request-context";
import { MoreLink, SectionHead, Title } from "./title";

/** Bitumen: a price-list style table where every grade has its own button. */
export function Bitumen({ t, page }: { t: Content; page?: ServicePage }) {
  const { bitumen } = t.services;
  const { title, items, other } = t.bitumenGrades;
  const head = page?.offer ?? bitumen;

  return (
    <section id={bitumen.id} className="shell py-14 sm:py-20 lg:py-28">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
        <div className="flex flex-col">
          <Title text={head.title} />
          <p className="mt-5 max-w-[33rem] text-lg leading-relaxed text-pretty text-ink/80 sm:mt-7">{head.description}</p>
          {!page && <MoreLink t={t} id="bitumen" />}
          <div className="relative mt-8 min-h-64 flex-1 overflow-hidden bg-ink sm:min-h-96 lg:mt-10">
            <Image
              src={page ? "/images/bitumen-close" : "/images/roller"}
              alt={page ? "" : t.alts.bitumen}
              fill
              sizes="(min-width: 1024px) 60vw, 120vw"
              className={`drift object-cover ${page ? "" : "object-right-bottom"}`}
            />
          </div>
        </div>

        <div className="flex flex-col">
          <h3 className="text-xl font-semibold">{title}</h3>
          <ul className="mt-4 grid flex-1 border-t-2 border-ink">
            {[...items, other].map((g) => (
              <li
                key={g.title}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-1 border-b border-ink/20 py-4 transition-colors duration-300 hover:bg-sand sm:px-3 sm:py-5"
              >
                <div>
                  <p className="display text-2xl leading-tight tracking-[-0.015em] sm:text-[1.75rem]">{g.title}</p>
                  <p className="mt-0.5 leading-snug text-pretty text-ink/75">{g.text}</p>
                </div>
                <RequestLink
                  service="bitumen"
                  values={{ grade: g === other ? "" : g.title }}
                  className="btn-small"
                >
                  {t.add}
                  <span className="sr-only">: {g.title}</span>
                </RequestLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <dl className="mt-12 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {t.bitumenUses.map((use) => (
          <div key={use.title} className="border-l-4 border-gold pl-4">
            <dt className="text-xl font-semibold">{use.title}</dt>
            <dd className="mt-1 leading-snug text-pretty text-ink/75">{use.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Polyethylene: a picture and three product cards in one row. */
export function Polyethylene({ t, page }: { t: Content; page?: ServicePage }) {
  return (
    <section id="polyethylene" className={page ? "" : "bg-sand"}>
      <div className="shell py-14 sm:py-20 lg:py-28">
        <SectionHead t={t} id="polyethylene" page={page} />
        <ul className={`mt-9 grid gap-3 lg:mt-14 lg:gap-4 ${page ? "md:grid-cols-3" : "sm:grid-cols-2 xl:grid-cols-4"}`}>
          {/* The page of the service shows this picture at its top. */}
          {!page && (
            <li className="relative min-h-56 overflow-hidden bg-ink xl:min-h-[25rem]">
              <Image
                src="/images/polyethylene"
                alt={t.alts.polyethylene}
                fill
                sizes="(min-width: 1280px) 45vw, (min-width: 640px) 70vw, 110vw"
                className="object-cover"
              />
            </li>
          )}
          {t.polymers.map((p) => (
            <li key={p.title} className={`flex flex-col p-6 sm:p-7 ${page ? "bg-sand" : "bg-white"}`}>
              <h3 className="display text-5xl leading-none">{p.title}</h3>
              <p className="mt-2 text-lg leading-snug text-ink/75">{p.name}</p>
              <ul className="mt-6 mb-7 grid gap-2.5 border-t border-ink/15 pt-5">
                {p.uses.map((u) => (
                  <li key={u} className="flex gap-3 text-lg leading-snug">
                    <Icon name="check" className="mt-0.5 size-5 text-bronze" />
                    {u}
                  </li>
                ))}
              </ul>
              <RequestLink service="polyethylene" values={{ polymer: p.title }} className="btn btn-gold mt-auto sm:w-full">
                {t.add}
                <span className="sr-only">: {p.title}</span>
              </RequestLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Farm products: the field fills the section, and the way from field to buyer runs along its lower edge. */
export function Agro({ t, page }: { t: Content; page?: ServicePage }) {
  const { agro } = t.services;
  if (page) return <AgroSteps t={t} page={page} />;

  return (
    <section id={agro.id} className="relative isolate overflow-hidden bg-ink text-white">
      <Image
        src="/images/wheat-field"
        alt={t.alts.agro}
        fill
        sizes="(min-width: 1024px) 115vw, (orientation: landscape) 120vw, 300vw"
        className="-z-20 object-cover object-[38%_100%] lg:object-bottom"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-ink/75 via-ink/40 via-45% to-ink/20" />
      <div className="shell flex flex-col pt-14 pb-5 sm:pt-20 sm:pb-8 lg:min-h-[52rem] lg:pt-28 lg:pb-12">
        <Title text={agro.title} onDark className="max-lg:text-[min(3.6rem,8.7vw)] lg:text-[min(6vw,5.4rem)]" />
        <p className="mt-5 max-w-[33rem] text-lg leading-relaxed text-pretty sm:mt-7">{agro.description}</p>
        <MoreLink t={t} id="agro" onDark />
        <RequestLink service="agro" className="btn btn-gold mt-6 self-start">
          {agro.action}
        </RequestLink>
        <ol className="mt-48 grid gap-px sm:mt-56 sm:grid-cols-2 lg:mt-auto lg:grid-cols-4">
          {t.agroSteps.map((s) => (
            <li key={s.title} className="flex flex-col bg-ink/85 p-5 sm:p-6">
              <h3 className="display text-2xl leading-tight tracking-[-0.015em]">{s.title}</h3>
              <p className="mt-1.5 mb-3 leading-snug text-pretty text-white/85">{s.text}</p>
              <StepLink t={t} step={s} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** On the page of the service the field is already at the top, so the steps stand beside a closer picture. */
function AgroSteps({ t, page }: { t: Content; page: ServicePage }) {
  return (
    <section id="agro" className="shell py-14 sm:py-20 lg:py-28">
      <SectionHead t={t} id="agro" page={page} />
      <div className="mt-9 grid gap-x-16 gap-y-8 lg:mt-14 lg:grid-cols-2">
        <div className="relative min-h-72 overflow-hidden bg-ink sm:min-h-96">
          <Image src="/images/wheat" alt="" fill sizes="(min-width: 1024px) 60vw, 120vw" className="drift object-cover" />
        </div>
        <ol className="border-t-2 border-ink">
          {t.agroSteps.map((s) => (
            <li key={s.title} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 border-b border-ink/20 py-5">
              <div>
                <h3 className="display text-2xl leading-tight tracking-[-0.015em] sm:text-[1.75rem]">{s.title}</h3>
                <p className="mt-0.5 text-lg leading-snug text-pretty text-ink/80">{s.text}</p>
              </div>
              <StepLink t={t} step={s} className="my-auto text-bronze" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function StepLink({ t, step, className = "" }: { t: Content; step: Content["agroSteps"][number]; className?: string }) {
  return step.to === "request" ? (
    <RequestLink service="agro" className={`link-arrow ${className}`}>
      {step.link}
    </RequestLink>
  ) : (
    <a href={pathTo(t.lang, step.to)} className={`link-arrow ${className}`}>
      {step.link}
    </a>
  );
}
