"use client";

import { useLang } from "@/lib/i18n";
import { RevealItem, RevealList } from "./reveal";
import { Chip, Section } from "./section";

export function Projects({ index }: { index: number }) {
  const { t } = useLang();
  return (
    <Section id="projects" index={index} title={t.ui.nav.projects}>
      <RevealList className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {t.projects.map((project, i) => (
          <RevealItem as="article" key={`${project.title}-${i}`} className="h-full">
            <div className="flex h-full flex-col rounded-lg border border-border bg-surface p-5 transition duration-200 hover:-translate-y-1 hover:border-accent hover:shadow-lg hover:shadow-accent/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-accent">
                {project.org}
              </span>
              <h3 className="mt-2 text-base font-semibold leading-snug text-foreground">{project.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
              {project.highlights.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted">
                  {project.highlights.map((h, j) => (
                    <li key={j} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
              {project.tags.length > 0 && (
                <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                  {project.tags.map((tag) => (
                    <Chip key={tag} variant="accent">
                      {tag}
                    </Chip>
                  ))}
                </div>
              )}
            </div>
          </RevealItem>
        ))}
      </RevealList>
    </Section>
  );
}
