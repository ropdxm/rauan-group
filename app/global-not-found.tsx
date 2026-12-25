import type { Metadata } from "next";
import { Logo } from "@/components/logo";
import { SiteDocument } from "@/components/site-document";
import { kz, ru } from "@/lib/content";
import { pathTo } from "@/lib/routes";

export const metadata: Metadata = { title: "404 | Rauan Group" };

/** Shown for a wrong address, in both languages, because the address does not tell which one the visitor reads. */
export default function NotFound() {
  return (
    <SiteDocument lang={ru.lang}>
      <main className="flex min-h-dvh flex-col bg-ink text-white">
        <div className="shell flex flex-1 flex-col items-start gap-12 py-8 lg:py-14">
          <Logo className="text-2xl sm:text-3xl" />
          <div className="my-auto grid w-full gap-x-16 gap-y-12 lg:grid-cols-2">
            {[ru, kz].map((t, i) => {
              const Heading = i ? "h2" : "h1";
              return (
                <section key={t.lang} lang={t.lang} className="flex flex-col items-start">
                  <Heading className="heading">{t.page.missing.title}</Heading>
                  <p className="mt-5 max-w-[30rem] text-lg leading-relaxed text-pretty text-white/90">{t.page.missing.text}</p>
                  <a href={pathTo(t.lang)} className="btn btn-gold mt-8">
                    {t.page.home}
                  </a>
                </section>
              );
            })}
          </div>
        </div>
      </main>
    </SiteDocument>
  );
}
