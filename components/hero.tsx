import Image from "next/image";
import type { Content } from "@/lib/content";

export function Hero({ t }: { t: Content }) {
  return (
    <div className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col bg-ink text-white lg:min-h-[max(38rem,100svh)]">
      {/* On an upright screen the picture takes only the top part, so the whole roller fits the width. */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[66%] lg:h-full short:h-full">
        <Image
          src="/images/roller"
          alt={t.alts.hero}
          fill
          preload
          sizes="(min-width: 1024px) 110vw, (orientation: landscape) 100vw, 110vh"
          className="object-cover object-right-bottom lg:object-bottom"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink to-transparent to-45% lg:from-ink/85 lg:via-ink/30 lg:via-32% lg:to-58% short:hidden" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-ink/90 via-ink/60 via-45% to-transparent to-75% short:block" />
        <div className="absolute inset-x-0 top-0 hidden h-48 bg-linear-to-b from-ink/85 to-transparent lg:block" />
      </div>

      {/* The fade behind the text keeps it readable when a small screen pushes it over the picture. */}
      <div className="mt-auto bg-linear-to-t from-ink from-55% to-transparent pt-24 pb-8 sm:pb-16 lg:bg-none lg:pt-[12.95rem] short:bg-none short:pt-6 short:pb-6">
        <div className="shell">
          <h1 className="display text-[min(11.7vw,6.4rem)] leading-[0.96] lg:text-[min(8.9vw,7.6rem)] short:text-[min(7vw,4rem)]">
            {t.hero.title[0]} <span className="block text-gold">{t.hero.title[1]}</span>
          </h1>
          <div className="mt-5 flex flex-col gap-7 sm:mt-10 sm:gap-8 lg:flex-row lg:items-end lg:justify-between short:mt-5 short:gap-6">
            <p className="max-w-[34rem] text-lg leading-relaxed text-pretty sm:text-xl short:max-w-[28rem] short:text-base">
              {t.hero.text}
            </p>
            <a href="#request" className="btn btn-gold self-start">
              {t.hero.action}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
