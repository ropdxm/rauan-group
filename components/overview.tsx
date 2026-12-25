import Image from "next/image";
import type { Content } from "@/lib/content";

/** The four lines of business as pictures. In the wide row the one under the pointer opens wider. */
export function Overview({ t }: { t: Content }) {
  return (
    <section aria-label={t.overview.label} className="shell py-14 sm:py-24 lg:py-28 short:py-12">
      <ul className="grid gap-2 sm:grid-cols-2 xl:flex xl:h-[40rem]">
        {t.overview.items.map((item) => (
          <li
            key={item.image}
            className="relative isolate flex min-h-[18rem] min-w-0 flex-1 overflow-hidden bg-ink text-white transition-[flex-grow] duration-700 ease-out sm:min-h-[23rem] lg:min-h-[27rem] xl:min-h-0 xl:hover:grow-[1.4] short:min-h-[17rem]"
          >
            <Image
              src={`/images/${item.image}`}
              alt=""
              fill
              sizes="(min-width: 1280px) 80vw, (min-width: 640px) 70vw, 130vw"
              className="-z-10 object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/95 via-ink/60 via-45% to-transparent to-85%" />
            <div className="mt-auto w-full p-6 pb-4 sm:p-8 xl:p-6 short:p-5">
              <h2 className="display text-[9vw] leading-none sm:text-[min(4.5vw,3.2rem)] xl:text-[min(2.4vw,2.05rem)]">{item.title}</h2>
              <ul className="mt-3 flex flex-row flex-wrap items-start gap-x-8 text-lg lg:mt-5 lg:gap-y-2 short:gap-x-5">
                {item.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="link inline-block py-2 lg:py-1">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
