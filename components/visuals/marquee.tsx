import type { ReactNode } from "react";

export type MarqueeItem = { label: string; icon: ReactNode };

export function Marquee({ items, label }: { items: readonly MarqueeItem[]; label: string }) {
  return (
    <div className="marquee mask-fade-x overflow-hidden" aria-label={label} role="region">
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item.label}>{item.label}</li>
        ))}
      </ul>
      <div aria-hidden className="animate-marquee flex w-max items-center">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-3 pr-14 text-lg font-semibold tracking-tight text-foreground/90 sm:text-xl">
            <span className="flex size-5 shrink-0 items-center justify-center text-emerald-400/90">{item.icon}</span>
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}
