import { company } from "@/lib/company";
import type { Content } from "@/lib/content";
import { LanguageSwitch } from "./language-switch";
import { Logo } from "./logo";
import { Menu } from "./menu";

/** A bar that stays on top on phones and tablets. On wide screens it lies over the hero picture. */
export function SiteHeader({ t }: { t: Content }) {
  return (
    <header className="sticky top-0 z-30 bg-ink text-white lg:absolute lg:inset-x-0 lg:bg-transparent short:static">
      <div className="shell flex h-16 items-center justify-between gap-2 sm:gap-6 lg:h-auto lg:py-8">
        <a href="#main" className="py-1.5 whitespace-nowrap lg:py-0">
          <Logo className="text-[1.2rem] sm:text-[1.35rem] lg:text-[1.7rem]" />
        </a>
        <nav aria-label={t.nav.label} className="hidden gap-8 lg:flex xl:gap-10">
          {t.nav.links.map((n) => (
            <a key={n.href} href={n.href} className="link-quiet py-2">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="-mr-2.5 flex items-center sm:gap-4 lg:mr-0 lg:gap-7">
          <LanguageSwitch t={t} />
          <a href={company.phones[0].href} aria-label={t.nav.call} className="icon-btn ml-1.5 sm:hidden">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 3.5h3.6l1.8 4.6-2.3 1.7a12.5 12.5 0 0 0 6.1 6.1l1.7-2.3 4.6 1.8V19a1.5 1.5 0 0 1-1.6 1.5C10.600 20 4 13.400 3.500 5.100A1.500 1.500 0 0 1 5 3.500Z" />
            </svg>
          </a>
          <a href={company.phones[0].href} className="link-quiet hidden py-2.5 whitespace-nowrap sm:inline lg:py-2">
            {company.phones[0].label}
          </a>
          <Menu t={t} />
        </div>
      </div>
    </header>
  );
}
