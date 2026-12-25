import type { Title as TitleText } from "@/lib/content";

/** A section heading. Its second part has the accent colour: gold on navy, bronze on light. It wraps as a whole. */
export function Title({ text, onDark = false, className = "" }: { text: TitleText; onDark?: boolean; className?: string }) {
  return (
    <h2 className={`heading ${className}`}>
      {text[0]} <span className={`inline-block ${onDark ? "text-gold" : "text-bronze"}`}>{text[1]}</span>
    </h2>
  );
}
