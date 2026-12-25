"use client";

import { company } from "@/lib/company";
import { serviceIds, type Content } from "@/lib/content";
import { Icon } from "./icons";
import { useRequest } from "./request-context";

/** The card in the hero: a direction, two fields, and the request opens in WhatsApp. */
export function QuickRequest({ t }: { t: Content }) {
  const { selected, select, service, values, fill, openWhatsApp } = useRequest();
  const { card } = t.hero;

  return (
    <form
      aria-labelledby="quick-title"
      onSubmit={(e) => {
        e.preventDefault();
        openWhatsApp();
      }}
      className="bg-white p-5 text-ink sm:p-7"
    >
      <h2 id="quick-title" className="display text-3xl leading-none">
        {card.title}
      </h2>
      <p className="mt-2.5 leading-snug text-pretty text-ink/75">{card.text}</p>

      <fieldset className="mt-5">
        <legend className="sr-only">{t.form.direction}</legend>
        <div className="grid grid-cols-3 gap-px border border-ink/20 bg-ink/20">
          {serviceIds.map((id) => (
            <label key={id} className="tile">
              <input
                type="radio"
                name="quick-service"
                value={id}
                checked={id === selected}
                onChange={() => select(id)}
                className="sr-only"
              />
              <Icon name={id} className="size-7" />
              {t.services[id].short}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 grid gap-4">
        {service.fields.slice(0, 2).map((f) => (
          <label key={f.id} className="block text-ink/75">
            {f.label}
            <input
              type="text"
              name={`quick-${f.id}`}
              required
              autoComplete="off"
              inputMode={f.id === "volume" ? "decimal" : undefined}
              placeholder={f.placeholder}
              value={values[f.id] ?? ""}
              onChange={(e) => fill({ [f.id]: e.target.value })}
              className="input text-ink"
            />
          </label>
        ))}
      </div>

      <button type="submit" className="btn btn-gold mt-6 sm:w-full">
        {card.action}
      </button>
      <a href={company.phones[0].href} className="link-quiet mt-2 flex min-h-11 items-center justify-center font-medium lg:mt-1">
        {company.phones[0].label}
      </a>
    </form>
  );
}
