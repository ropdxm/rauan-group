import { company } from "@/lib/company";
import type { Content } from "@/lib/content";
import { Icon } from "./icons";

/** The office address. It opens the company on the 2GIS map. */
export function OfficeLink({ t, className = "" }: { t: Content; className?: string }) {
  return (
    <a href={company.map[t.lang]} target="_blank" rel="noopener noreferrer" className={`link-quiet flex items-start gap-2.5 ${className}`}>
      <Icon name="contacts" className="mt-0.5 size-6 text-gold" />
      <span className="text-pretty">
        {t.place.city}, {t.place.street}
        <span className="sr-only">, {t.place.map}</span>
      </span>
    </a>
  );
}

export function TikTokLink({ className = "" }: { className?: string }) {
  return (
    <a href={company.tiktok} target="_blank" rel="noopener noreferrer" className={`link-quiet flex items-center gap-2.5 ${className}`}>
      <Icon name="tiktok" className="size-6 text-gold" />
      TikTok
    </a>
  );
}
