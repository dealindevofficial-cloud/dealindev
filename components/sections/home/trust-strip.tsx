import type { ReactNode } from "react";
import { Marquee } from "@/components/visuals";
import { trustStrip } from "@/data/home";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-5">
      {children}
    </svg>
  );
}

const icons: ReactNode[] = [
  // Business-first strategy: target
  <Icon key="target"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></Icon>,
  // Senior-level engineering: code
  <Icon key="code"><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /></Icon>,
  // Transparent weekly updates: calendar check
  <Icon key="calendar"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /><path d="m9 16 2 2 4-4" /></Icon>,
  // SEO & performance: gauge
  <Icon key="gauge"><path d="m12 14 4-4" /><path d="M3.34 19a10 10 0 1 1 17.32 0" /></Icon>,
  // AI: sparkles
  <Icon key="sparkles"><path d="M12 3l1.9 5.8L20 10.7l-6.1 1.9L12 18.5l-1.9-5.9L4 10.7l6.1-1.9z" /><path d="M19 3v4M17 5h4" /></Icon>,
  // Scale: trending up
  <Icon key="trend"><path d="m22 7-8.5 8.5-5-5L2 17" /><path d="M16 7h6v6" /></Icon>,
];

const items = trustStrip.points.map((label, i) => ({ label, icon: icons[i % icons.length] }));

export function TrustStrip() {
  return (
    <div className="tone-dark border-y border-surface-border py-7">
      <Marquee items={items} label={trustStrip.ariaLabel} />
    </div>
  );
}
