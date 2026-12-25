"use client";

import Image from "next/image";
import { useState } from "react";
import { company } from "@/lib/company";
import { serviceIds, type Content } from "@/lib/content";
import { useSelectedService } from "./service-context";

export function RequestForm({ t }: { t: Content }) {
  const { selected, select } = useSelectedService();
  const service = t.services[selected];
  const [values, setValues] = useState<Record<string, string>>({});

  // Shared ids ("to", "volume") keep their value when the direction changes.
  const fields = [
    ...service.fields.map((f) => ({ ...f, autoComplete: "off", required: true })),
    { id: "name", label: t.form.name, placeholder: "", autoComplete: "name", required: true },
    { id: "company", label: t.form.company, placeholder: "", autoComplete: "organization", required: false },
  ];

  const lines = fields
    .map((f) => ({ label: f.id === "company" ? t.form.companyShort : f.label, value: values[f.id]?.trim() }))
    .filter((l) => l.value);
  const message = [
    `${t.form.greeting} ${t.form.subject}: ${service.name.toLowerCase()}.`,
    ...lines.map((l) => `${l.label}: ${l.value}`),
  ].join("\n");

  function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = event.nativeEvent.submitter as HTMLButtonElement | null;
    if (submitter?.value === "email") {
      const subject = encodeURIComponent(`${t.form.subject}: ${service.name.toLowerCase()}`);
      window.location.href = `mailto:${company.email}?subject=${subject}&body=${encodeURIComponent(message.replaceAll("\n", "\r\n"))}`;
      return;
    }
    window.open(
      `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <section id="request" aria-labelledby="request-title" className="grid lg:grid-cols-2">
      <div className="relative isolate flex min-h-[31rem] overflow-hidden bg-ink text-white sm:min-h-[36rem] short:min-h-[24rem]">
        {/* On phones the picture ends higher, so the truck stands above the numbers. */}
        <div className="absolute inset-x-0 top-0 bottom-20 -z-20 sm:bottom-0">
          <Image
            src="/images/truck-front"
            alt={t.alts.request}
            fill
            sizes="(min-width: 1024px) 60vw, 110vw"
            className="object-cover object-[60%_100%] sm:object-[60%_60%]"
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-ink from-32% to-transparent sm:from-ink/95 sm:from-0%" />
        <address className="mt-auto ml-auto flex w-full flex-col items-start px-5 pt-10 pb-7 sm:py-10 lg:gap-1 text-lg not-italic sm:px-8 lg:max-w-[42rem] lg:px-12 lg:py-16">
          {company.phones.map((p) => (
            <a key={p.href} href={p.href} className="display link-quiet tracking-normal [word-spacing:0.08em] py-1 text-4xl leading-tight sm:text-5xl lg:py-0">
              {p.label}
            </a>
          ))}
          <a href={`mailto:${company.email}`} className="link-quiet mt-1 py-2 lg:mt-3 lg:py-0">
            {company.email}
          </a>
        </address>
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
              <label key={id} className="choice min-[420px]:last:odd:col-span-2">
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
                onChange={(e) => setValues((v) => ({ ...v, [f.id]: e.target.value }))}
                className="input text-ink"
              />
            </label>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <button type="submit" value="whatsapp" className="btn btn-gold">
            {t.form.whatsapp}
          </button>
          <button type="submit" value="email" className="btn btn-outline">
            {t.form.email}
          </button>
        </div>
      </form>
    </section>
  );
}
