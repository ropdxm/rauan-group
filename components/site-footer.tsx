import { company } from "@/lib/company";
import { serviceIds, topicIds, type Content, type PageId } from "@/lib/content";
import { pageInfo } from "@/lib/page-info";
import { pathTo } from "@/lib/routes";
import { OfficeLink, TikTokLink } from "./contact-links";
import { LanguageSwitch } from "./language-switch";
import { Logo } from "./logo";

export function SiteFooter({ t, current }: { t: Content; current?: PageId }) {
  return (
    <footer className="bg-ink text-white">
      <div className="shell grid gap-x-12 gap-y-10 py-12 sm:grid-cols-2 sm:py-16 lg:grid-cols-[1.3fr_1fr_auto] lg:py-20">
        <div className="flex flex-col items-start sm:max-lg:col-span-2">
          <Logo className="text-3xl sm:text-4xl" />
          <p className="mt-6 mb-7 text-lg text-white/75">{t.footer.text}</p>
          <LanguageSwitch t={t} current={current} />
        </div>
        <nav aria-label={t.footer.services}>
          <h2 className="text-lg font-semibold text-gold">{t.footer.services}</h2>
          <ul className="mt-2 text-lg lg:mt-4">
            {[...serviceIds, ...topicIds].map((id) => (
              <li key={id}>
                <a href={pathTo(t.lang, id)} className="link-quiet inline-block py-2 lg:py-1">
                  {pageInfo(t, id).name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-lg font-semibold text-gold">
            <a href={pathTo(t.lang, "contacts")} className="link-quiet inline-flex min-h-11 items-center lg:min-h-0">
              {t.footer.contacts}
            </a>
          </h2>
          <address className="mt-2 flex flex-col items-start text-lg not-italic lg:mt-4">
            {company.phones.map((p) => (
              <a key={p.href} href={p.href} className="link-quiet py-2 whitespace-nowrap lg:py-1">
                {p.label}
              </a>
            ))}
            <a href={`mailto:${company.email}`} className="link-quiet py-2 lg:py-1">
              {company.email}
            </a>
            <OfficeLink t={t} className="-ml-0.5 max-w-[17rem] py-2 lg:mt-1 lg:py-1" />
            <TikTokLink className="-ml-0.5 py-2 lg:py-1" />
          </address>
        </div>
      </div>
    </footer>
  );
}
