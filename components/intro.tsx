import Image from "next/image";
import { company } from "@/lib/company";
import type { Content } from "@/lib/content";

export function Intro({ t }: { t: Content }) {
  return (
    <section
      aria-labelledby="intro-title"
      className="relative isolate flex min-h-[clamp(36rem,90svh,44rem)] overflow-hidden bg-[#c9a7b4] lg:min-h-[max(46rem,100svh)] short:min-h-svh"
    >
      <Image
        src="/images/sunset"
        alt={t.intro.alt}
        fill
        sizes="(orientation: landscape) 100vw, 260vw"
        className="-z-10 object-cover object-[77%_100%] lg:object-[50%_80%] short:object-[50%_60%]"
      />
      <div className="shell pt-14 sm:pt-20 lg:pt-24 short:py-10">
        <h2 id="intro-title" className="display flex items-end gap-3 sm:gap-6">
          <span className="text-[clamp(11rem,25vw,22rem)] leading-[0.74] short:text-[7.5rem]">
            {company.years}
          </span>
          <span className="text-[clamp(4rem,9vw,8rem)] leading-[0.74] short:text-5xl">
            {t.intro.years}
          </span>
        </h2>
        <div className="gold-bar mt-9 h-1 w-28 sm:mt-12 sm:w-40 short:mt-6" aria-hidden="true" />
        <p className="mt-6 max-w-[18rem] text-2xl leading-snug font-medium text-balance sm:max-w-[23rem] sm:text-3xl short:mt-4 short:max-w-none short:text-xl">
          {t.intro.text}
        </p>
      </div>
    </section>
  );
}
