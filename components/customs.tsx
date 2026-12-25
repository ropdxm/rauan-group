"use client";

import Image from "next/image";
import { useState } from "react";
import type { Content } from "@/lib/content";
import { RequestLink } from "./request-context";
import { Title } from "./title";

/** A list of customs services. On wide screens the chosen one opens beside the list, on phones under its name. */
export function Customs({ t }: { t: Content }) {
  const { customs } = t.services;
  const [open, setOpen] = useState(0);
  const part = t.customsParts[open];

  return (
    <section id={customs.id} className="bg-ink text-white">
      <div className="shell py-14 sm:py-20 lg:py-28">
        <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-2">
          <Title text={customs.title} onDark />
          <p className="max-w-[35rem] text-lg leading-relaxed text-pretty text-white/90">{customs.description}</p>
        </div>

        <div className="mt-9 grid gap-4 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <ul className="flex flex-col border border-white/15 bg-navy">
            {t.customsParts.map((p, i) => (
              <li key={p.title} className="flex flex-1 flex-col border-white/15 not-last:border-b">
                <button
                  type="button"
                  aria-expanded={i === open}
                  aria-controls={`customs-${i}`}
                  onClick={() => setOpen(i)}
                  className="group flex min-h-16 flex-1 items-center gap-4 px-5 py-4 text-left text-xl leading-tight font-semibold transition-colors duration-300 hover:bg-white/8 aria-expanded:text-gold sm:px-7 lg:aria-expanded:bg-gold lg:aria-expanded:text-ink"
                >
                  <span className="flex-1">{p.title}</span>
                  <span className="transition-transform duration-300 group-aria-expanded:max-lg:rotate-90" aria-hidden="true">
                    →
                  </span>
                </button>
                <p id={`customs-${i}`} hidden={i !== open} className="px-5 pb-5 text-lg leading-relaxed text-pretty text-white/90 sm:px-7 lg:hidden">
                  {p.text}
                </p>
              </li>
            ))}
          </ul>

          <div className="flex flex-col border border-white/15 bg-navy">
            <div className="relative aspect-16/10 overflow-hidden lg:aspect-auto lg:min-h-[21rem] lg:flex-1">
              {/* All pictures stay in place, so changing between them does not flicker. */}
              {t.customsParts.map((p, i) => (
                <Image
                  key={p.image}
                  src={`/images/${p.image}`}
                  alt={i === 0 ? t.alts.customs : ""}
                  fill
                  sizes="(min-width: 1024px) 65vw, 110vw"
                  className={`object-cover object-[78%_60%] transition-opacity duration-500 ${i === open ? "" : "opacity-0"}`}
                />
              ))}
            </div>
            <div className="p-5 sm:p-7 lg:grid lg:min-h-64 lg:content-between lg:gap-6">
              <div aria-live="polite" className="hidden lg:block">
                <h3 className="display text-4xl leading-none">{part.title}</h3>
                <p className="mt-3 max-w-[36rem] text-lg leading-relaxed text-pretty text-white/90">{part.text}</p>
              </div>
              <RequestLink service="customs" values={{ need: part.title }} className="btn btn-gold justify-self-start">
                {customs.action}
              </RequestLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
