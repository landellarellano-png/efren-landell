"use client";

import { useLang } from "@/lib/i18n";
import { Reveal, RevealItem, RevealList } from "./reveal";
import { Section } from "./section";

export function About({ index }: { index: number }) {
  const { t } = useLang();
  return (
    <Section id="about" index={index} title={t.about.heading}>
      <Reveal className="space-y-4 text-base leading-relaxed text-muted sm:text-lg">
        {t.about.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </Reveal>
      <RevealList as="ul" className="mt-8 flex flex-wrap gap-2">
        {t.about.focusAreas.map((area) => (
          <RevealItem as="li" key={area}>
            <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent-soft px-3 py-1 text-sm font-medium text-accent">
              {area}
            </span>
          </RevealItem>
        ))}
      </RevealList>
    </Section>
  );
}
