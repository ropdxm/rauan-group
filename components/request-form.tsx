"use client";

import Image from "next/image";
import { company } from "@/lib/company";
import { serviceIds, type Content } from "@/lib/content";
import { OfficeLink, TikTokLink } from "./contact-links";
import { useRequest } from "./request-context";

/** `contacts` puts the phones and the address on the picture. The contacts page already has them above. */
export function RequestForm({ t, contacts = true }: { t: Content; contacts?: boolean }) {
  const { selected, select, service, values, fill, openWhatsApp } = useRequest();

  const fields = [
    ...service.fields.map((f) => ({ ...f, autoComplete: "off", required: true })),
    { id: "name", label: t.form.name, placeholder: "", autoComplete: "name", required: true },
    { id: "company", label: t.form.company, placeholder: "", autoComplete: "organization", required: false },
  ];

  function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    openWhatsApp();
  }

  return (
    <section id="request" aria-labelledby="request-title" className="grid lg:grid-cols-2">
      <div
        className={`relative isolate flex overflow-hidden bg-ink text-white ${
          contacts ? "min-h-[39rem] sm:min-h-[36rem] short:min-h-[24rem]" : "min-h-[90vw] sm:min-h-[60vw] lg:min-h-0"
        }`}
      >
        {/* On phones the picture ends higher, so the truck stands above the numbers. */}
        <div className={`absolute inset-x-0 top-0 -z-20 sm:bottom-0 ${contacts ? "bottom-52" : "bottom-0"}`}>
          <Image
            src="/images/truck-front"
            alt={t.alts.request}
            fill
            sizes="(min-width: 1024px) 60vw, 110vw"
            className="object-cover object-[60%_100%] sm:object-[60%_60%]"
          />
        </div>
        {contacts && <Contacts t={t} />}
      </div>

      <form
        onSubmit={submit}
        className="w-full px-5 py-14 sm:px-8 sm:py-24 lg:max-w-[42rem] lg:px-12 xl:pl-16"
      >
        <h2 id="request-title" className="heading">
          {t.form.title}
        </h2>
        <p className="mt-6 max-w-[31rem] text-lg leading-relaxed text-pretty text-ink/80">{t.form.text}</p>

        <fieldset className="mt-10">
          <legend className="text-ink/75">{t.form.direction}</legend>
          <div className="mt-3 grid grid-cols-1 gap-px border border-ink/25 bg-ink/25 min-[420px]:grid-cols-2">
            {serviceIds.map((id) => (
              <label key={id} className="choice">
                <input
                  type="radio"
                  name="service"
                  value={id}
                  checked={id === selected}
                  onChange={() => select(id)}
                  className="sr-only"
                />
                {t.services[id].name}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {fields.map((f) => (
            <label key={f.id} className="block text-ink/75">
              {f.label}
              <input
                type="text"
                name={f.id}
                required={f.required}
                autoComplete={f.autoComplete}
                inputMode={f.id === "volume" ? "decimal" : undefined}
                placeholder={f.placeholder}
                value={values[f.id] ?? ""}
                onChange={(e) => fill({ [f.id]: e.target.value })}
                className="input text-ink"
              />
            </label>
          ))}
        </div>

        <button type="submit" className="btn btn-gold mt-12">
          {t.form.whatsapp}
        </button>
      </form>
    </section>
  );
}

function Contacts({ t }: { t: Content }) {
  return (
    <>
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-ink from-68% to-transparent sm:from-ink/95 sm:from-0%" />
      <address className="mt-auto ml-auto flex w-full flex-col items-start px-5 pt-10 pb-7 sm:py-10 lg:gap-1 text-lg not-italic sm:px-8 lg:max-w-[42rem] lg:px-12 lg:py-16">
        {company.phones.map((p) => (
          <a key={p.href} href={p.href} className="display link-quiet tracking-normal [word-spacing:0.08em] py-1 text-4xl leading-tight sm:text-5xl lg:py-0">
            {p.label}
          </a>
        ))}
        <div className="mt-1 flex flex-wrap items-center gap-x-7 lg:mt-3">
          <a href={`mailto:${company.email}`} className="link-quiet py-2 lg:py-0">
            {company.email}
          </a>
          <TikTokLink className="py-2 lg:py-0" />
        </div>
        <OfficeLink t={t} className="-ml-0.5 py-2 lg:mt-2 lg:py-0" />
      </address>
    </>
  );
}
