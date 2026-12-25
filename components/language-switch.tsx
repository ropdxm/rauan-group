import type { Content } from "@/lib/content";

const languages = [
  { lang: "kk", href: "/kz", code: "KZ", name: "Қазақша" },
  { lang: "ru", href: "/", code: "RU", name: "Русский" },
];

/** Plain links: each language has its own root layout, so switching always loads a new page. */
export function LanguageSwitch({ t }: { t: Content }) {
  return (
    <nav aria-label={t.nav.language} className="flex border border-white/45">
      {languages.map((l) => (
        <a
          key={l.lang}
          href={l.href}
          lang={l.lang}
          hrefLang={l.lang}
          aria-label={l.name}
          aria-current={l.lang === t.lang ? "page" : undefined}
          className="flex h-11 min-w-11 items-center justify-center px-2.5 font-medium transition-colors duration-300 lg:h-10 hover:bg-white/15 aria-[current=page]:bg-white aria-[current=page]:text-ink"
        >
          {l.code}
        </a>
      ))}
    </nav>
  );
}
