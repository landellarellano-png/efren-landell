"use client";

import { Download, MapPin } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { ContactIcon } from "./icons";
import { Chip } from "./section";
import { SECTION_IDS } from "./sections";
import { LanguageToggle, ThemeToggle } from "./toggles";
import { useActiveSection } from "./use-active-section";

export const CV_PATH = "/cv-efren-landell-arellano.pdf";

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function isExternal(href: string) {
  return href.startsWith("http");
}

export function Sidebar() {
  const { t } = useLang();
  const { profile } = t;
  const active = useActiveSection(SECTION_IDS);
  const sidebarSkills = t.skills.flatMap((group) => group.items).slice(0, 14);

  return (
    <aside
      aria-label={profile.name}
      className="bg-sidebar text-sidebar-foreground lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-80 lg:flex-col lg:overflow-y-auto lg:border-r lg:border-sidebar-border"
    >
      <div className="flex flex-1 flex-col gap-8 px-6 py-10 sm:px-8 lg:pt-6 lg:pb-10">
        {/* Language + theme toggles first, so they're visible immediately (desktop; mobile has them in MobileBar) */}
        <div className="hidden items-center justify-between lg:flex">
          <LanguageToggle variant="sidebar" />
          <ThemeToggle variant="sidebar" />
        </div>

        {/* Identity */}
        <div>
          <div
            aria-hidden="true"
            className="flex h-16 w-16 items-center justify-center rounded-lg border border-sidebar-border bg-accent font-mono text-xl font-semibold tracking-wider text-white"
          >
            {initials(profile.name)}
          </div>
          <h1 className="mt-5 text-2xl font-semibold leading-tight tracking-tight">{profile.name}</h1>
          <p className="mt-1 text-base font-medium text-sidebar-foreground/90">{profile.title}</p>
          <p className="mt-2 font-mono text-xs text-sidebar-muted">{profile.tagline}</p>

          <div className="mt-5 flex flex-col gap-2 text-sm text-sidebar-muted">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              {profile.location}
            </span>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-sidebar-border bg-white/5 px-2.5 py-1 text-xs text-sidebar-foreground">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-success opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              {profile.availability}
            </span>
          </div>
        </div>

        {/* Contact links */}
        <ul className="flex flex-col gap-1.5 text-sm">
          {t.contact.map((link) => (
            <li key={link.kind}>
              <a
                href={link.href}
                {...(isExternal(link.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group inline-flex items-center gap-2.5 rounded text-sidebar-muted transition-colors hover:text-sidebar-foreground"
              >
                <ContactIcon kind={link.kind} className="h-4 w-4 shrink-0 text-sidebar-muted group-hover:text-accent" />
                <span className="break-all">{link.label}</span>
              </a>
            </li>
          ))}
        </ul>

        {/* Section nav (desktop only) */}
        <nav className="hidden lg:block">
          <ul className="flex flex-col border-l border-sidebar-border">
            {SECTION_IDS.map((id) => {
              const isActive = active === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`-ml-px flex items-center border-l-2 py-1.5 pl-4 text-sm transition-colors ${
                      isActive
                        ? "border-accent font-medium text-sidebar-foreground"
                        : "border-transparent text-sidebar-muted hover:border-sidebar-muted hover:text-sidebar-foreground"
                    }`}
                  >
                    {t.ui.nav[id]}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Compact skills (desktop only; full list lives in the Skills section) */}
        <div className="hidden flex-wrap gap-1.5 lg:flex" aria-hidden="true">
          {sidebarSkills.map((skill) => (
            <Chip key={skill} variant="sidebar">
              {skill}
            </Chip>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-auto flex flex-col gap-4">
          <a
            href={CV_PATH}
            download
            className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent/90"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {t.ui.downloadCv}
          </a>
        </div>
      </div>
    </aside>
  );
}
