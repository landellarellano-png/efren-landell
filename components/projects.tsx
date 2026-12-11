"use client";

import Image from "next/image";
import { CirclePlay } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { projectMedia, type ProjectImage, type ProjectMedia } from "@/content/project-media";
import type { Lang, UILabels } from "@/content/types";
import { GithubIcon } from "./icons";
import { RevealItem, RevealList } from "./reveal";
import { Chip, Section } from "./section";

const isExternal = (href: string) => /^https?:\/\//.test(href);

function MediaFigure({ image, caption, lang }: { image: ProjectImage; caption: string; lang: Lang }) {
  return (
    <figure className="overflow-hidden rounded-md border border-border">
      <Image
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt[lang]}
        sizes="(min-width: 768px) 360px, 100vw"
        className="h-auto w-full bg-background"
      />
      <figcaption className="border-t border-border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}

/** Renders only the media that exists. With no media, renders nothing at all. */
function ProjectExtras({ media, labels, lang }: { media?: ProjectMedia; labels: UILabels["projectMedia"]; lang: Lang }) {
  if (!media) return null;
  const { photo, diagram, video, repo } = media;
  const localVideo = video && !isExternal(video.src) ? video : undefined;
  const videoLink = video && isExternal(video.src) ? video.src : undefined;
  const hasLinks = Boolean(videoLink || repo);

  if (!photo && !diagram && !localVideo && !hasLinks) return null;

  return (
    <div className="mt-4 space-y-3">
      {photo && <MediaFigure image={photo} caption={labels.photo} lang={lang} />}
      {diagram && <MediaFigure image={diagram} caption={labels.diagram} lang={lang} />}
      {localVideo && (
        <figure className="overflow-hidden rounded-md border border-border">
          <video controls preload="metadata" poster={localVideo.poster} className="w-full bg-black">
            <source src={localVideo.src} />
          </video>
          <figcaption className="border-t border-border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            {labels.video}
          </figcaption>
        </figure>
      )}
      {hasLinks && (
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium">
          {videoLink && (
            <a
              href={videoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded text-accent hover:underline"
            >
              <CirclePlay className="h-4 w-4" aria-hidden="true" />
              {labels.watchVideo}
            </a>
          )}
          {repo && (
            <a
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded text-accent hover:underline"
            >
              <GithubIcon className="h-4 w-4" />
              {labels.repo}
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export function Projects({ index }: { index: number }) {
  const { t, lang } = useLang();
  return (
    <Section id="projects" index={index} title={t.ui.nav.projects}>
      <RevealList className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {t.projects.map((project) => (
          <RevealItem as="article" key={project.id} className="h-full">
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
              <ProjectExtras media={projectMedia[project.id]} labels={t.ui.projectMedia} lang={lang} />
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
