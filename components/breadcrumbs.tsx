import type { Content, PageId } from "@/lib/content";
import { trail } from "@/lib/page-info";

export function Breadcrumbs({ t, id }: { t: Content; id: PageId }) {
  const steps = trail(t, id);
  const last = steps.pop();

  return (
    <nav aria-label={t.page.path}>
      <ol className="flex flex-wrap items-center gap-x-3 text-white/85">
        {steps.map((s) => (
          <li key={s.path} className="flex items-center gap-3">
            <a href={s.path} className="link-quiet inline-flex min-h-11 items-center">
              {s.name}
            </a>
            <span aria-hidden="true" className="text-gold">
              →
            </span>
          </li>
        ))}
        <li aria-current="page">{last?.name}</li>
      </ol>
    </nav>
  );
}
