import type { ReactNode } from "react";

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  inverse = false,
  action,
  titleId,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  inverse?: boolean;
  action?: ReactNode;
  titleId?: string;
}) {
  return (
    <div className="mb-12 grid gap-6 border-t border-current/20 pt-5 md:mb-16 md:grid-cols-12 md:gap-8">
      <div className={`font-mono text-[11px] uppercase tracking-[0.16em] md:col-span-3 ${inverse ? "text-fog" : "text-neutral-600"}`}>
        <span className={`mr-3 px-1.5 py-0.5 ${inverse ? "text-signal" : "bg-ink text-signal"}`}>{index}</span>
        {eyebrow}
      </div>
      <div className="md:col-span-7">
        <h2 id={titleId} className="max-w-4xl text-4xl font-medium leading-[0.98] tracking-[-0.055em] sm:text-5xl lg:text-6xl">{title}</h2>
        {description ? (
          <p className={`mt-6 max-w-2xl text-base leading-relaxed sm:text-lg ${inverse ? "text-neutral-300" : "text-neutral-700"}`}>
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="flex items-end md:col-span-2 md:justify-end">{action}</div> : null}
    </div>
  );
}
