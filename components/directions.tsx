"use client";

import Image from "next/image";
import { bitumenUses, getService, type Service } from "@/lib/company";
import { useSelectedService } from "./service-context";

function RequestLink({ service, className }: { service: Service; className: string }) {
  const { select } = useSelectedService();
  return (
    <a href="#request" onClick={() => select(service.id)} className={className}>
      {service.action}
    </a>
  );
}

export function Directions() {
  const bitumen = getService("bitumen");
  const freight = getService("freight");
  const pair = [getService("handling"), getService("wholesale")];

  return (
    <section id="directions" aria-label="Направления">
      <article id={bitumen.id} className="relative isolate overflow-hidden bg-ink text-white">
        <div className="absolute inset-x-0 top-0 -z-10 h-[92vw] overflow-hidden lg:h-full">
          <Image
            src="/images/bitumen"
            alt="Густой чёрный битум льётся и ложится складками"
            fill
            sizes="(min-width: 1024px) 100vw, 150vw"
            className="drift object-cover object-[78%_50%] lg:object-center"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink from-8% to-transparent lg:h-2/5" />
        </div>
        <div className="shell flex flex-col pt-[80vw] pb-16 sm:pb-20 lg:min-h-[58rem] lg:pt-32">
          <h2 className="display text-[clamp(3.75rem,11vw,10.5rem)] leading-[0.9]">{bitumen.title}</h2>
          <p className="mt-7 max-w-[31rem] text-lg leading-relaxed text-pretty text-white/90 sm:mt-10 sm:text-xl">
            {bitumen.description}
          </p>
          <RequestLink service={bitumen} className="btn btn-gold mt-10 self-start" />
          <dl className="mt-16 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:mt-auto lg:grid-cols-4 lg:pt-24">
            {bitumenUses.map((use) => (
              <div key={use.title} className="border-t border-gold/60 pt-5">
                <dt className="text-xl font-medium text-gold">{use.title}</dt>
                <dd className="mt-2 max-w-[20rem] leading-relaxed text-pretty text-white/85">{use.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </article>

      <div className="shell flex flex-col gap-20 py-20 sm:gap-32 sm:py-32">
        <article id={freight.id}>
          <div className="aspect-4/3 overflow-hidden sm:aspect-video">
            <Image
              src="/images/freight"
              alt="Тягач с синим полуприцепом Rauan Group на трассе в степи"
              width={2000}
              height={1125}
              sizes="(min-width: 1344px) 1250px, 100vw"
              className="drift size-full object-cover object-[60%_50%]"
            />
          </div>
          <div className="mt-8 grid gap-x-16 gap-y-5 sm:mt-10 lg:grid-cols-2">
            <h2 className="display text-[clamp(2.4rem,5vw,4.5rem)] leading-none">{freight.title}</h2>
            <div>
              <p className="max-w-[32rem] text-lg leading-relaxed text-pretty text-ink/80">{freight.description}</p>
              <RequestLink service={freight} className="link mt-6 inline-block text-lg" />
            </div>
          </div>
        </article>

        <div className="grid gap-x-8 gap-y-20 md:grid-cols-2 lg:gap-x-12">
          {pair.map((s) => (
            <article key={s.id} id={s.id}>
              <div className="aspect-4/3 overflow-hidden">
                <Image
                  src={`/images/${s.id}`}
                  alt={
                    s.id === "handling"
                      ? "Кран поднимает контейнер над штабелем"
                      : "Ряды деревянных ящиков с яблоками"
                  }
                  width={1400}
                  height={1050}
                  sizes="(min-width: 1344px) 610px, (min-width: 768px) 50vw, 100vw"
                  className="drift size-full object-cover"
                />
              </div>
              <h2 className="display mt-8 text-[clamp(2rem,3.4vw,3rem)] leading-[1.05]">{s.title}</h2>
              <p className="mt-4 max-w-[32rem] text-lg leading-relaxed text-pretty text-ink/80">{s.description}</p>
              <RequestLink service={s} className="link mt-6 inline-block text-lg" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
