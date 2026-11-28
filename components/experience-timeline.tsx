"use client";

import { useLang } from "@/lib/i18n";
import { RevealItem, RevealList } from "./reveal";
import { Chip, Section } from "./section";

export function ExperienceTimeline({ index }: { index: number }) {
  const { t } = useLang();
  return (
    <Section id="experience" index={index} title={t.ui.nav.experience}>
      <RevealList as="ol" className="relative ml-1.5 border-l border-border">
        {t.experience.map((job, i) => (
          <RevealItem as="li" key={`${job.company}-${job.role}-${i}`} className="relative pb-10 pl-8 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-accent bg-background"
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <h3 className="text-lg font-semibold text-foreground">{job.role}</h3>
              <span className="shrink-0 font-mono text-xs text-muted">{job.period}</span>
            </div>
            <p className="mt-0.5 text-sm font-medium text-accent">
              {job.company}
              {job.type ? <span className="font-normal text-muted"> · {job.type}</span> : null}
            </p>
            {job.highlights.length > 0 && (
              <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted">
                {job.highlights.map((h, j) => (
                  <li key={j} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}
            {job.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {job.tags.map((tag) => (
                  <Chip key={tag}>{tag}</Chip>
                ))}
              </div>
            )}
          </RevealItem>
        ))}
      </RevealList>
    </Section>
  );
}
