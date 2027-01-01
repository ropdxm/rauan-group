import { topicIds, type Content, type PageId, type ServiceId, type TopicId } from "./content";
import { pages } from "./pages";
import { pathTo } from "./routes";
import { topics } from "./topics";

export const isTopic = (id: PageId): id is TopicId => topicIds.some((t) => t === id);

/** The name of a page, its title and description for search engines, and the service its request form starts with. */
export function pageInfo(t: Content, id: PageId): { name: string; meta: Content["meta"]; service: ServiceId } {
  if (id === "contacts") return { name: t.footer.contacts, meta: t.contacts.meta, service: "bitumen" };
  if (isTopic(id)) {
    const { name, meta, parent } = topics[t.lang][id];
    return { name, meta, service: parent };
  }
  return { name: t.services[id].name, meta: pages[t.lang][id].meta, service: id };
}

/** The way from the home page to this one. */
export function trail(t: Content, id: PageId) {
  const ids = isTopic(id) ? [pageInfo(t, id).service, id] : [id];
  return [{ name: t.page.home, path: pathTo(t.lang) }, ...ids.map((p) => ({ name: pageInfo(t, p).name, path: pathTo(t.lang, p) }))];
}
