"use client";

import { createContext, useContext, useState } from "react";
import { company } from "@/lib/company";
import type { Content, ServiceId } from "@/lib/content";

type Values = Record<string, string>;

function useRequestState(t: Content, start: ServiceId) {
  const [selected, select] = useState(start);
  // Shared ids ("to", "volume") keep their value when the direction changes.
  const [values, setValues] = useState<Values>({});
  const service = t.services[selected];

  /** The request as a short letter. WhatsApp shows *text* in bold and _text_ in italics. */
  function compose() {
    const value = (id: string) => values[id]?.trim() ?? "";
    const route = service.fields.some((f) => f.id === "from") && value("from") && value("to");
    const details = service.fields.flatMap((f) => {
      let text = value(f.id);
      let name = f.brief;
      if (!text || (route && f.id === "to")) return [];
      if (route && f.id === "from") {
        name = t.form.route;
        text = `${text} → ${value("to")}`;
      }
      if (f.unit && /^[\d\s.,]+$/.test(text)) text += ` ${f.unit}`;
      return `• ${name}: *${text}*`;
    });
    const sender = [value("name"), value("company")].filter(Boolean).join(", ");
    return [service.opening, details.join("\n"), [sender, `_${t.form.source}_`].filter(Boolean).join("\n")].filter(Boolean).join("\n\n");
  }

  return {
    selected,
    select,
    service,
    values,
    fill: (more: Values) => setValues((v) => ({ ...v, ...more })),
    openWhatsApp: () =>
      window.open(`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(compose())}`, "_blank", "noopener,noreferrer"),
  };
}

const RequestContext = createContext<ReturnType<typeof useRequestState> | null>(null);

/** One request for the whole page: the hero card, the buttons in the sections and the form all fill it in. `start` is the service chosen at first. */
export function RequestProvider({ t, start = "bitumen", children }: { t: Content; start?: ServiceId; children: React.ReactNode }) {
  return <RequestContext value={useRequestState(t, start)}>{children}</RequestContext>;
}

export function useRequest() {
  const value = useContext(RequestContext);
  if (!value) throw new Error("useRequest needs a RequestProvider");
  return value;
}

/** Opens the form with a service chosen and, if given, some fields already filled in. */
export function RequestLink({
  service,
  values,
  className,
  children,
}: {
  service: ServiceId;
  values?: Values;
  className: string;
  children: React.ReactNode;
}) {
  const { select, fill } = useRequest();
  return (
    <a
      href="#request"
      onClick={() => {
        select(service);
        if (values) fill(values);
      }}
      className={className}
    >
      {children}
    </a>
  );
}
