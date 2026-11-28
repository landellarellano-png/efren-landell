import type { ReactNode } from "react";
import { Reveal } from "./reveal";

export function SectionHeading({ id, index, children }: { id: string; index: number; children: ReactNode }) {
  return (
    <Reveal className="mb-8">
      <div className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
        <span aria-hidden="true">{String(index).padStart(2, "0")}</span>
        <span aria-hidden="true" className="h-px w-10 bg-accent" />
      </div>
      <h2 id={id} className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        {children}
      </h2>
    </Reveal>
  );
}

/** Page section with an accessible heading. */
export function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: number;
  title: ReactNode;
  children: ReactNode;
}) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="border-b border-border py-16 last:border-b-0 sm:py-20">
      <SectionHeading id={headingId} index={index}>
        {title}
      </SectionHeading>
      {children}
    </section>
  );
}

export function Chip({ children, variant = "default" }: { children: ReactNode; variant?: "default" | "accent" | "sidebar" }) {
  const styles = {
    default: "border-border bg-surface text-muted",
    accent: "border-accent/30 bg-accent-soft text-accent",
    sidebar: "border-sidebar-border bg-white/5 text-sidebar-muted",
  }[variant];
  return (
    <span className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-xs leading-5 ${styles}`}>
      {children}
    </span>
  );
}
