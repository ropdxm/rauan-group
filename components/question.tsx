"use client";

import { useId, useState } from "react";
import type { Item } from "@/lib/content";

/** A question whose answer unfolds under it. The motion is in the `question` styles of app/globals.css. */
export function Question({ item, startOpen }: { item: Item; startOpen: boolean }) {
  const [open, setOpen] = useState(startOpen);
  const id = useId();

  return (
    <div data-open={open || undefined} className="question relative border-b border-ink/20">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
          className="flex min-h-18 w-full items-center gap-5 py-4 text-left text-xl leading-snug font-semibold"
        >
          <span className="flex-1 text-pretty">{item.title}</span>
          <span className="sign" aria-hidden="true" />
        </button>
      </h3>
      <div id={id} className="answer">
        <div>
          <p className="max-w-[40rem] pr-14 pb-7 text-lg leading-relaxed text-pretty text-ink/80">{item.text}</p>
        </div>
      </div>
    </div>
  );
}
