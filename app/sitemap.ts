import type { MetadataRoute } from "next";
import { company } from "@/lib/company";
import { serviceIds } from "@/lib/content";
import { pathTo } from "@/lib/routes";

export const dynamic = "force-static";

/** Every page in both languages, each with a link to its translation. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [undefined, ...serviceIds].flatMap((service) => {
    const languages = { ru: company.url + pathTo("ru", service), kk: company.url + pathTo("kk", service) };
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
