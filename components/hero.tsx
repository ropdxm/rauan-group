import Image from "next/image";
import type { Content } from "@/lib/content";
import { QuickRequest } from "./quick-request";

export function Hero({ t }: { t: Content }) {
  const { tagline, title, text, facts } = t.hero;

  return (
    <div className="relative isolate bg-ink text-white">
      <div className="shell grid gap-x-12 pb-10 lg:min-h-[max(47rem,min(100svh,60rem))] lg:grid-cols-[minmax(0,1fr)_25rem] lg:pt-44 lg:pb-16">
        <div className="flex flex-col items-start pt-9 sm:pt-14 lg:pt-0">
          <h1 className="display mt-6 text-[min(10.6vw,5rem)] leading-[0.98] lg:text-[5.4vw] xl:text-[min(6.1vw,6rem)]">
            {title[0]} <span className="block text-gold">{title[1]}</span>
          </h1>
          <p className="mt-6 max-w-[29rem] text-lg leading-relaxed text-pretty">{text}</p>
          <dl className="mt-8 grid w-full grid-cols-[auto_auto_auto] justify-between gap-x-3 sm:justify-start sm:gap-x-12 lg:mt-auto lg:pt-10">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1.5 max-w-[8.5rem] leading-snug text-white/85 max-[359px]:text-sm">{f.label}</dt>
                <dd className="display text-[min(2.25rem,9.6vw)] leading-none whitespace-nowrap text-gold sm:text-5xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* On phones the truck stands above the card. From lg up the same picture fills the hero. */}
        <div className="relative pt-[62vw] sm:pt-[50vw] lg:static lg:self-center lg:pt-0 short:pt-[38vw]">
          <div className="absolute -inset-x-5 top-0 -z-10 h-[84vw] sm:-inset-x-8 sm:h-[60vw] lg:inset-0 lg:h-full short:h-[48vw]">
            <Image
              src="/images/haul"
              alt={t.alts.hero}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 110vw, 105vw"
              className="object-cover object-[62%_50%] lg:object-[60%_70%]"
            />
            <div className="absolute inset-0 bg-linear-to-b from-ink to-transparent to-28% lg:hidden" />
            <div className="absolute inset-0 hidden bg-linear-to-r from-ink from-12% via-ink/80 via-36% to-transparent to-68% lg:block" />
            <div className="absolute inset-x-0 top-0 hidden h-56 bg-linear-to-b from-ink/90 to-transparent lg:block" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink to-transparent" />
          </div>
          <QuickRequest t={t} />
        </div>
      </div>
    </div>
  );
}
