import type { MetadataRoute } from "next";
import { company } from "@/lib/company";
import { pageIds, pathTo } from "@/lib/routes";

export const dynamic = "force-static";

/** Every page in both languages, each with a link to its translation. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [undefined, ...pageIds].flatMap((page) => {
    const languages = { ru: company.url + pathTo("ru", page), kk: company.url + pathTo("kk", page) };
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
