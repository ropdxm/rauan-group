import type { Content, PageId } from "./content";

type Lang = Content["lang"];

/** The last part of each address. Both languages use the same one: /bitum/ and /kz/bitum/. */
export const slugs: Record<PageId, string> = {
  bitumen: "bitum",
  polyethylene: "polietilen",
  agro: "selhozprodukciya",
  logistics: "logistika",
  customs: "tamozhnya",
  warehouse: "sklady",
  china: "dostavka-iz-kitaya",
  railway: "zheleznodorozhnye-perevozki",
  contacts: "kontakty",
};

export const pageIds = Object.keys(slugs) as PageId[];

/** The address of a page, or of the home page when none is given. */
export function pathTo(lang: Lang, page?: PageId) {
  return `${lang === "ru" ? "/" : "/kz/"}${page ? `${slugs[page]}/` : ""}`;
}

export function pageBySlug(slug: string) {
  const id = pageIds.find((p) => slugs[p] === slug);
  if (!id) throw new Error(`No page has the address "${slug}"`);
  return id;
}

/** Where a menu link leads. The list of services is on the home page. Every page but the contacts has its own questions. */
export function linkTo(lang: Lang, to: Content["nav"]["links"][number]["to"], current?: PageId) {
  if (to === "faq") return current === "contacts" ? `${pathTo(lang)}#faq` : "#faq";
  if (to === "services") return `${pathTo(lang)}#services`;
  return pathTo(lang, to);
}
