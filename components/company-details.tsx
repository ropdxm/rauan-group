import { company } from "@/lib/company";
import { CopyButton } from "./copy-button";

export function CompanyDetails() {
  const rows: [string, React.ReactNode][] = [
    ["Название", company.name],
    [
      "БИН",
      <span key="bin" className="flex flex-wrap gap-x-5">
        <span className="tabular-nums">{company.bin}</span>
        <CopyButton value={company.bin} label="Скопировать" />
      </span>,
    ],
    ["Регистрация", company.registered],
    ["Юридический адрес", company.address],
  ];

  return (
    <section id="company" aria-labelledby="company-title">
      <div className="shell grid gap-x-20 gap-y-10 py-20 sm:py-32 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <h2 id="company-title" className="heading">
            Реквизиты
          </h2>
          <p className="mt-6 max-w-[26rem] text-lg leading-relaxed text-ink/80">
            Данные для договора и проверки контрагента.
          </p>
        </div>
        <dl className="divide-y divide-ink/20 border-y border-ink/20">
          {rows.map(([term, value]) => (
            <div key={term} className="grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[12rem_1fr]">
              <dt className="text-ink/70">{term}</dt>
              <dd className="text-lg leading-snug">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
