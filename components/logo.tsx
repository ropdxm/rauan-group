import { company } from "@/lib/company";

/** Wordmark set after the office banner. Replace with the vector logo when there is one. */
export function Logo({ className = "" }: { className?: string }) {
  const [first, ...rest] = company.name.split(" ");
  return (
    <span className={`font-brand inline-block uppercase ${className}`}>
      <span className="block text-[1em] leading-none font-bold tracking-[0.13em]">{first}</span>{" "}
      <span className="mt-[0.32em] flex items-center gap-[0.55em] text-[0.56em] leading-none tracking-[0.24em]">
        <span className="gold-bar h-[0.16em] w-[2em]" aria-hidden="true" />
        {rest.join(" ")}
      </span>
    </span>
  );
}
