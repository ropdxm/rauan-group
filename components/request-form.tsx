"use client";

import { useState } from "react";
import { company, getService, services } from "@/lib/company";
import { useSelectedService } from "./service-context";

export function RequestForm() {
  const { selected, select } = useSelectedService();
  const service = getService(selected);
  const [values, setValues] = useState<Record<string, string>>({});

  // Shared ids ("to", "volume") keep their value when the direction changes.
  const fields = [
    ...service.fields.map((f) => ({ ...f, autoComplete: "off", required: true })),
    { id: "name", label: "Ваше имя", placeholder: undefined, autoComplete: "name", required: true },
    { id: "company", label: "Компания (если есть)", placeholder: undefined, autoComplete: "organization", required: false },
  ];

  const lines = fields
    .map((f) => ({ label: f.id === "company" ? "Компания" : f.label, value: values[f.id]?.trim() }))
    .filter((l) => l.value);
  const message = [
    `Здравствуйте! Заявка: ${service.title.toLowerCase()}.`,
    ...lines.map((l) => `${l.label}: ${l.value}`),
  ].join("\n");

  function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = event.nativeEvent.submitter as HTMLButtonElement | null;
    if (submitter?.value === "email") {
      const subject = encodeURIComponent(`Заявка: ${service.title.toLowerCase()}`);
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
    <section id="request" aria-labelledby="request-title" className="bg-dusk text-white">
      <div className="shell grid gap-x-20 gap-y-12 py-20 sm:py-32 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <h2 id="request-title" className="heading">
            Запросить цену
          </h2>
          <p className="mt-6 max-w-[26rem] text-lg leading-relaxed text-white/90">
            Заполните поля, и заявка откроется готовым сообщением в WhatsApp или
            в почте. Останется нажать «Отправить».
          </p>
          <address className="mt-10 flex flex-col items-start gap-3 text-xl not-italic">
            {company.phones.map((p) => (
              <a key={p.href} href={p.href} className="link-quiet">
                {p.label}
              </a>
            ))}
            <a href={`mailto:${company.email}`} className="link-quiet">
              {company.email}
            </a>
          </address>
        </div>

        <form onSubmit={submit}>
          <fieldset>
            <legend className="text-white/85">Направление</legend>
            <div className="mt-3 grid grid-cols-1 gap-px border border-white/35 bg-white/35 min-[420px]:grid-cols-2">
              {services.map((s) => (
                <label key={s.id} className="choice">
                  <input
                    type="radio"
                    name="service"
                    value={s.id}
                    checked={s.id === selected}
                    onChange={() => select(s.id)}
                    className="sr-only"
                  />
                  {s.title}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-8 grid gap-x-6 gap-y-7 sm:grid-cols-2">
            {fields.map((f) => (
              <label key={f.id} className="block text-white/85">
                {f.label}
                <input
                  type="text"
                  name={f.id}
                  required={f.required}
                  autoComplete={f.autoComplete}
                  placeholder={f.placeholder}
                  value={values[f.id] ?? ""}
                  onChange={(e) => setValues((v) => ({ ...v, [f.id]: e.target.value }))}
                  className="input"
                />
              </label>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <button type="submit" value="whatsapp" className="btn btn-gold">
              Открыть в WhatsApp
            </button>
            <button type="submit" value="email" className="btn btn-outline">
              Открыть в почте
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
