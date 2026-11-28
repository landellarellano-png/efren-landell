"use client";

import { useLang } from "@/lib/i18n";
import { RevealItem, RevealList } from "./reveal";
import { Chip, Section } from "./section";

export function Skills({ index }: { index: number }) {
  const { t } = useLang();
  return (
    <Section id="skills" index={index} title={t.ui.nav.skills}>
      <RevealList className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {t.skills.map((group) => (
          <RevealItem key={group.category} className="rounded-lg border border-border bg-surface p-5">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-foreground">
              {group.category}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <li key={item}>
                  <Chip>{item}</Chip>
                </li>
              ))}
            </ul>
          </RevealItem>
        ))}
      </RevealList>
    </Section>
  );
}
