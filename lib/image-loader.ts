"use client";

/** "/images/freight" at width 1080 becomes "/images/freight-1080.webp". */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return `${src}-${width}.webp`;
}
