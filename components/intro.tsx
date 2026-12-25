import Image from "next/image";
import { company } from "@/lib/company";

export function Intro() {
  return (
    <section aria-labelledby="intro-title">
      <div className="relative isolate flex min-h-[44rem] overflow-hidden bg-[#c9a7b4] lg:min-h-[max(46rem,100svh)]">
        <Image
          src="/images/sunset"
          alt="Тягач Rauan Group на трассе на закате, за ним горы"
          fill
          sizes="(min-width: 1024px) 100vw, 260vw"
          className="-z-10 object-cover object-[77%_100%] lg:object-[50%_80%]"
        />
        <div className="shell pt-14 sm:pt-20 lg:pt-24">
          <h2 id="intro-title" className="font-brand flex items-end gap-4 sm:gap-6">
            <span className="text-[clamp(9rem,21vw,19rem)] leading-[0.74] font-extrabold tracking-[-0.05em] italic">
              {company.years}
            </span>
            <span className="text-[clamp(2.5rem,5.4vw,5rem)] leading-[0.74] font-extrabold uppercase">
              лет
            </span>
          </h2>
          <div className="gold-bar mt-9 h-1 w-28 sm:mt-12 sm:w-40" aria-hidden="true" />
          <p className="mt-6 max-w-[24rem] text-xl leading-snug font-medium text-pretty sm:max-w-[21rem] sm:text-2xl">
            Товар и доставку можно заказать в&nbsp;одной группе компаний.
          </p>
        </div>
      </div>

      <ul className="shell grid gap-x-10 gap-y-12 py-16 sm:py-24 md:grid-cols-3">
        {company.activities.map((a) => (
          <li key={a.title}>
            <h3 className="display text-4xl leading-none sm:text-5xl md:text-3xl lg:text-5xl">{a.title}</h3>
            <p className="mt-5 max-w-[22rem] text-lg leading-relaxed text-pretty text-ink/80">{a.text}</p>
            <a href={a.href} className="link mt-5 inline-block text-lg">
              {a.link}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
