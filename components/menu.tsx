"use client";

import { useRef } from "react";
import { company } from "@/lib/company";
import type { Content, PageId } from "@/lib/content";
import { linkTo } from "@/lib/routes";
import { Logo } from "./logo";

/** The section links on screens too narrow for the row in the header. */
export function Menu({ t, current }: { t: Content; current?: PageId }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={t.nav.open}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="icon-btn"
      >
        <svg viewBox="0 0 24 24" className="size-7" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <path d="M3 8h18M3 16h18" />
        </svg>
      </button>

      <dialog ref={dialog} aria-label={t.nav.label} className="menu">
        <div className="shell flex min-h-full flex-col pb-8">
          <div className="flex h-16 shrink-0 items-center justify-between">
            <Logo className="text-[1.2rem]" />
            <button type="button" aria-label={t.nav.close} onClick={close} className="icon-btn -mr-2.5">
              <svg viewBox="0 0 24 24" className="size-7" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <path d="m5 5 14 14M19 5 5 19" />
              </svg>
            </button>
          </div>
          <nav aria-label={t.nav.label} className="mt-6 flex flex-col short:mt-0 short:grid short:grid-cols-2 short:gap-x-8">
            {t.nav.links.map((n) => (
              <a
                key={n.to}
                href={linkTo(t.lang, n.to, current)}
                aria-current={n.to === current ? "page" : undefined}
                onClick={close}
                className="display aria-[current=page]:text-gold border-b border-white/20 py-4 text-[2.1rem] leading-tight short:py-2.5 short:text-3xl"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <address className="mt-auto flex flex-col items-start pt-10 text-xl not-italic short:flex-row short:gap-x-8 short:pt-4 short:text-lg">
            {company.phones.map((p) => (
              <a key={p.href} href={p.href} className="py-2 whitespace-nowrap">
                {p.label}
              </a>
            ))}
            <a href={`mailto:${company.email}`} className="py-2">
              {company.email}
            </a>
          </address>
        </div>
      </dialog>
    </div>
  );
}
