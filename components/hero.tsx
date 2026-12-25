import { company } from "@/lib/company";
import { BitumenSurface } from "./bitumen-surface";
import { Logo } from "./logo";

const nav = [
  { href: "#directions", label: "Направления" },
  { href: "#request", label: "Заявка" },
  { href: "#company", label: "Реквизиты" },
];

export function Hero() {
  return (
    <div className="relative isolate flex min-h-[max(38rem,100svh)] flex-col bg-ink text-white">
      <BitumenSurface />
      <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/25 to-ink/45" />

      <header className="shell relative flex items-center justify-between gap-6 py-6 sm:py-8">
        <a href="#main" className="whitespace-nowrap">
          <Logo className="text-[1.35rem] sm:text-[1.7rem]" />
        </a>
        <nav aria-label="Основное меню" className="hidden gap-10 md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="link-quiet py-2">
              {n.label}
            </a>
          ))}
        </nav>
        <a href={company.phones[0].href} className="link-quiet py-2 whitespace-nowrap">
          <span className="sm:hidden">Позвонить</span>
          <span className="hidden sm:inline">{company.phones[0].label}</span>
        </a>
      </header>

      <div className="shell relative mt-auto pt-24 pb-10 sm:pb-16">
        <h1 className="display max-w-[15ch] text-[clamp(2.6rem,6.6vw,6.5rem)] leading-[1.02] text-balance">
          Битум и&nbsp;логистика из&nbsp;Туркестанской области
        </h1>
        <div className="mt-8 flex flex-col gap-8 sm:mt-10 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[31rem] text-lg leading-relaxed text-white/85">
            {company.name} — группа компаний. Поставляем битум, перевозим
            и&nbsp;обрабатываем грузы, торгуем оптом.
          </p>
          <a href="#request" className="btn btn-gold self-start">
            Запросить цену
          </a>
        </div>
      </div>
    </div>
  );
}
