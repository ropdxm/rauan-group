import { serviceIds, type Content, type ServiceId } from "./content";

type Lang = Content["lang"];

/** The last part of each address. Both languages use the same one: /bitum/ and /kz/bitum/. */
export const slugs: Record<ServiceId, string> = {
  bitumen: "bitum",
  polyethylene: "polietilen",
  agro: "selhozprodukciya",
  logistics: "logistika",
  customs: "tamozhnya",
  warehouse: "sklady",
};

/** The address of a service page, or of the home page when no service is given. */
export function pathTo(lang: Lang, service?: ServiceId) {
  return `${lang === "ru" ? "/" : "/kz/"}${service ? `${slugs[service]}/` : ""}`;
}

export function serviceBySlug(slug: string) {
  const id = serviceIds.find((s) => slugs[s] === slug);
  if (!id) throw new Error(`No service page has the address "${slug}"`);
  return id;
}

/** Where a menu link leads: a service has its own page, the list of services is on the home page, questions are on every page. */
export function linkTo(lang: Lang, to: ServiceId | "services" | "faq") {
  if (to === "faq") return "#faq";
  if (to === "services") return `${pathTo(lang)}#services`;
  return pathTo(lang, to);
}
