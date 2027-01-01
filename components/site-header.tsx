import { company } from "@/lib/company";
import type { Content, PageId } from "@/lib/content";
import { linkTo, pathTo } from "@/lib/routes";
import { LanguageSwitch } from "./language-switch";
import { Logo } from "./logo";
import { Menu } from "./menu";

/** A bar that stays on top on phones and tablets. On wide screens: contacts above, menu below, over the hero picture. */
export function SiteHeader({ t, current }: { t: Content; current?: PageId }) {
  return (
    <header className="sticky top-0 z-30 bg-ink text-white lg:absolute lg:inset-x-0 lg:bg-transparent short:static">
      <div className="hidden border-b border-white/20 lg:block">
        <div className="shell flex h-12 items-center gap-8">
          <p className="mr-auto text-white/80">{t.footer.text}</p>
          {company.phones.map((p) => (
            <a key={p.href} href={p.href} className="link-quiet whitespace-nowrap">
              {p.label}
            </a>
          ))}
          <a href={`mailto:${company.email}`} className="link-quiet">
            {company.email}
          </a>
        </div>
      </div>
      <div className="shell flex h-16 items-center justify-between gap-2 sm:gap-6 lg:h-24">
        <a href={pathTo(t.lang)} className="py-1.5 whitespace-nowrap lg:py-0">
          <Logo className="text-[1.2rem] sm:text-[1.35rem] lg:text-[1.6rem]" />
        </a>
        <nav aria-label={t.nav.label} className="hidden gap-5 lg:flex xl:gap-9 xl:text-lg">
          {t.nav.links.map((n) => (
            <a
              key={n.to}
              href={linkTo(t.lang, n.to, current)}
              aria-current={n.to === current ? "page" : undefined}
              // Seven links do not fit below 1280px, and the questions stand on the page itself.
              className={`link-quiet py-2 aria-[current=page]:text-gold ${n.to === "faq" ? "max-xl:hidden" : ""}`}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="-mr-2.5 flex items-center gap-1.5 sm:gap-4 lg:mr-0">
          <LanguageSwitch t={t} current={current} />
          <a href={company.phones[0].href} className="link-quiet hidden py-2.5 whitespace-nowrap sm:inline lg:hidden">
            {company.phones[0].label}
          </a>
          <a href="#request" className="hidden h-10 items-center bg-gold px-5 font-semibold whitespace-nowrap text-ink transition-colors duration-300 hover:bg-[#f3d3a0] lg:flex">
            {t.nav.request}
          </a>
          <Menu t={t} current={current} />
        </div>
      </div>
    </header>
  );
}
