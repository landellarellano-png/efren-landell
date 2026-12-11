"use client";

import { GraduationCap, Languages } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { RevealItem, RevealList } from "./reveal";
import { Section } from "./section";

export function Education({ index }: { index: number }) {
  const { t } = useLang();
  return (
    <Section id="education" index={index} title={t.ui.nav.education}>
      <RevealList className="grid grid-cols-1 gap-4">
        {t.education.map((ed, i) => (
          <RevealItem
            as="article"
            key={i}
            className="flex gap-4 rounded-lg border border-border bg-surface p-5"
          >
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent"
            >
              <GraduationCap className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h3 className="text-base font-semibold text-foreground">{ed.degree}</h3>
                <span className="shrink-0 font-mono text-xs text-muted">{ed.period}</span>
              </div>
              <p className="mt-0.5 text-sm font-medium text-accent">{ed.school}</p>
              {ed.detail ? <p className="mt-2 text-sm leading-relaxed text-muted">{ed.detail}</p> : null}
            </div>
          </RevealItem>
        ))}
        <RevealItem as="article" className="flex gap-4 rounded-lg border border-border bg-surface p-5">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent"
          >
            <Languages className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-semibold text-foreground">{t.languages.heading}</h3>
            <p className="mt-0.5 text-sm font-medium text-accent">{t.languages.items.join(" · ")}</p>
          </div>
        </RevealItem>
      </RevealList>
    </Section>
  );
}
