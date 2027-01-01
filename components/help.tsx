import { company } from "@/lib/company";
import type { Content, Item, Title as TitleText } from "@/lib/content";
import { Icon } from "./icons";
import { Question } from "./question";
import { Title } from "./title";

/** Five steps in a row, joined by a line. */
export function Process({ title, text, steps }: { title: TitleText; text?: string; steps: Item[] }) {
  return (
    <section className="shell py-14 sm:py-20 lg:py-28">
      <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-2">
        <Title text={title} />
        {text && <p className="max-w-[35rem] text-lg leading-relaxed text-pretty text-ink/80">{text}</p>}
      </div>
      <ol className="mt-9 grid lg:mt-14 lg:grid-cols-5 lg:gap-x-6">
        {steps.map((s, i) => (
          <li
            key={s.title}
            className="relative grid grid-cols-[3.25rem_1fr] gap-x-4 pb-7 last:pb-0 lg:block lg:pb-0"
          >
            {/* The line that joins the steps: down on phones, across on wide screens. */}
            {i < steps.length - 1 && (
              <span
                className="absolute top-13 bottom-0 left-[1.6rem] w-0.5 bg-gold lg:top-[1.6rem] lg:right-[-1.5rem] lg:bottom-auto lg:left-13 lg:h-0.5 lg:w-auto"
                aria-hidden="true"
              />
            )}
            <span className="display flex size-13 items-center justify-center bg-ink text-2xl text-gold" aria-hidden="true">
              {i + 1}
            </span>
            <div className="lg:mt-6">
              <h3 className="display pt-1.5 text-[1.75rem] leading-none tracking-[-0.02em] lg:pt-0">{s.title}</h3>
              <p className="mt-2 text-lg leading-snug text-pretty text-ink/80">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Faq({ t, items = t.faq.items }: { t: Content; items?: Item[] }) {
  return (
    <section id="faq" className="border-t border-ink/15">
      <div className="shell grid gap-x-16 gap-y-8 py-14 sm:py-20 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:py-28">
        <div>
          <Title text={t.faq.title} />
          <p className="mt-5 max-w-[22rem] text-lg leading-relaxed text-pretty text-ink/80">{t.faq.text}</p>
          <div className="mt-4 flex flex-col items-start text-xl font-semibold lg:gap-1">
            <a href={company.phones[0].href} className="link-quiet inline-flex min-h-11 items-center gap-3">
              <Icon name="phone" className="size-6 text-bronze" />
              {company.phones[0].label}
            </a>
            <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" className="link-quiet inline-flex min-h-11 items-center gap-3">
              <Icon name="whatsapp" className="size-6 text-bronze" />
              WhatsApp
            </a>
          </div>
        </div>
        <div className="border-t-2 border-ink">
          {items.map((q, i) => (
            <Question key={q.title} item={q} startOpen={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Call, WhatsApp and the price button, always at hand on phones. It stops above the request form. */
export function PhoneBar({ t }: { t: Content }) {
  return (
    <div className="sticky bottom-0 z-20 grid grid-cols-[auto_auto_1fr] gap-2 bg-ink p-2 text-white sm:hidden">
      <a href={company.phones[0].href} aria-label={t.nav.call} className="icon-btn border border-white/30">
        <Icon name="phone" />
      </a>
      <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="icon-btn border border-white/30">
        <Icon name="whatsapp" />
      </a>
      <a href="#request" className="flex items-center justify-center bg-gold px-4 text-lg font-semibold text-ink">
        {t.nav.request}
      </a>
    </div>
  );
}
