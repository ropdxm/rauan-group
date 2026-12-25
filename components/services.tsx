"use client";

import Image from "next/image";
import type { Content, Service } from "@/lib/content";
import { useSelectedService } from "./service-context";

function RequestLink({ service, className }: { service: Service; className: string }) {
  const { select } = useSelectedService();
  return (
    <a href="#request" onClick={() => select(service.id)} className={className}>
      {service.action}
    </a>
  );
}

export function Services({ t }: { t: Content }) {
  const { bitumen, polyethylene, agro, logistics, customs } = t.services;

  return (
    <>
      <section id={bitumen.id} className="relative isolate overflow-hidden bg-ink text-white">
        <div className="absolute inset-x-0 top-0 -z-10 h-[92vw] overflow-hidden lg:h-full short:h-full">
          <Image
            src="/images/bitumen"
            alt={t.alts.bitumen}
            fill
            sizes="(min-width: 1024px) 100vw, 150vw"
            className="drift object-cover object-[78%_50%] lg:object-center"
          />
          <div className="absolute inset-0 hidden bg-linear-to-r from-ink from-12% via-ink/70 via-42% to-transparent to-72% lg:block short:block" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink from-8% to-transparent lg:h-1/2 short:hidden" />
        </div>
        <div className="shell flex flex-col pt-[80vw] pb-14 sm:pb-20 lg:min-h-[58rem] lg:pt-32 short:pt-16">
          <h2 className="display text-[min(26vw,11rem)] leading-[0.9] lg:text-[min(17vw,15rem)] short:text-[17vw]">{bitumen.title}</h2>
          <p className="mt-7 max-w-[31rem] text-lg leading-relaxed text-pretty text-white/90 sm:mt-10 sm:text-xl">
            {bitumen.description}
          </p>
          <RequestLink service={bitumen} className="btn btn-gold mt-10 self-start" />
          <dl className="mt-12 grid gap-x-8 gap-y-6 sm:mt-16 sm:gap-y-9 sm:grid-cols-2 lg:mt-auto lg:grid-cols-4 lg:pt-24">
            {t.bitumenUses.map((use) => (
              <div key={use.title} className="border-t border-gold/60 pt-4 sm:pt-5">
                <dt className="display text-2xl leading-tight tracking-[-0.015em] text-gold">{use.title}</dt>
                <dd className="mt-1.5 max-w-[20rem] leading-relaxed text-pretty text-white/85 sm:mt-2">{use.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id={polyethylene.id} className="grid lg:min-h-[46rem] lg:grid-cols-2 short:grid-cols-2">
        <div className="relative aspect-4/3 overflow-hidden bg-ink lg:order-2 lg:aspect-auto short:order-2 short:aspect-auto">
          <Image
            src="/images/polyethylene"
            alt={t.alts.polyethylene}
            fill
            sizes="(min-width: 1024px) 70vw, 100vw"
            className="drift object-cover"
          />
        </div>
        <div className="ml-auto flex w-full flex-col justify-center px-5 pt-10 pb-16 sm:px-8 sm:pt-12 sm:pb-20 short:py-14 lg:max-w-[42rem] lg:px-12 lg:py-24">
          <h2 className="display text-[min(15.4vw,7rem)] leading-[0.95] lg:text-[min(7.4vw,6.6rem)] short:text-[7.2vw]">{polyethylene.title}</h2>
          <p className="mt-7 max-w-[31rem] text-lg leading-relaxed text-pretty text-ink/80 sm:text-xl">
            {polyethylene.description}
          </p>
          <RequestLink service={polyethylene} className="btn btn-gold mt-10 self-start" />
        </div>
      </section>

      <section
        id={agro.id}
        className="relative isolate flex min-h-[44rem] overflow-hidden sm:min-h-[52rem] bg-ink text-white lg:min-h-[max(50rem,100svh)] short:min-h-[34rem]"
      >
        <Image
          src="/images/wheat-field"
          alt={t.alts.agro}
          fill
          sizes="(min-width: 1024px) 115vw, (orientation: landscape) 100vw, 270vw"
          className="-z-20 object-cover object-[38%_100%] lg:object-bottom"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-ink/65 via-ink/35 via-40% to-transparent to-65%" />
        <div className="shell pt-14 sm:pt-24 short:pt-16">
          <h2 className="display text-[min(8.4vw,7.2rem)] leading-[0.98]">{agro.title}</h2>
          <p className="mt-7 max-w-[31rem] text-lg leading-relaxed text-pretty sm:mt-9 sm:text-xl">
            {agro.description}
          </p>
          <RequestLink service={agro} className="btn btn-gold mt-9" />
        </div>
      </section>

      <section id={logistics.id} className="shell py-14 sm:py-32 short:py-16">
        <div className="aspect-4/3 overflow-hidden sm:aspect-video short:aspect-5/2">
          <Image
            src="/images/freight"
            alt={t.alts.logistics}
            width={2000}
            height={1125}
            sizes="(min-width: 1344px) 1250px, 100vw"
            className="drift size-full object-cover object-[60%_50%]"
          />
        </div>
        <div className="mt-8 grid gap-x-16 gap-y-6 sm:mt-12 lg:grid-cols-2">
          <h2 className="heading text-balance">{logistics.title}</h2>
          <div>
            <p className="max-w-[34rem] text-lg leading-relaxed text-pretty text-ink/80 sm:text-xl">
              {logistics.description}
            </p>
            <RequestLink service={logistics} className="btn btn-gold mt-9" />
          </div>
        </div>
      </section>

      <section id={customs.id} className="relative isolate overflow-hidden bg-ink text-white">
        <div className="absolute inset-x-0 top-0 -z-10 h-[84vw] overflow-hidden lg:h-full short:h-full">
          <Image
            src="/images/customs"
            alt={t.alts.customs}
            fill
            sizes="(min-width: 1024px) 115vw, 140vw"
            className="drift object-cover object-right"
          />
          <div className="absolute inset-0 hidden bg-linear-to-r from-ink from-18% via-ink/70 via-38% to-transparent to-58% lg:block short:block" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink from-6% to-transparent short:hidden" />
        </div>
        <div className="shell flex flex-col justify-center pt-[80vw] pb-14 sm:pb-20 lg:min-h-[max(50rem,100svh)] lg:py-24 short:pt-16">
          <h2 className="display max-w-[7em] text-[min(12.6vw,6.5rem)] leading-[0.95] lg:text-[min(6.4vw,5.6rem)] short:text-[7vw]">
            {customs.title}
          </h2>
          <p className="mt-7 max-w-[31rem] text-lg leading-relaxed text-pretty sm:text-xl">{customs.description}</p>
          <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 sm:gap-y-8 lg:max-w-[36rem]">
            {t.customsParts.map((part) => (
              <div key={part.title} className="border-t border-gold/60 pt-4">
                <dt className="display text-2xl leading-tight tracking-[-0.015em] text-gold">{part.title}</dt>
                <dd className="mt-1.5 leading-relaxed text-pretty text-white/90">{part.text}</dd>
              </div>
            ))}
          </dl>
          <RequestLink service={customs} className="btn btn-gold mt-11 self-start" />
        </div>
      </section>
    </>
  );
}
