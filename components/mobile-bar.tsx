"use client";

import { useLang } from "@/lib/i18n";
import { initials } from "./sidebar";
import { LanguageToggle, ThemeToggle } from "./toggles";

/** Slim sticky bar shown below lg, where the sidebar becomes a static header block. */
export function MobileBar() {
  const { t } = useLang();
  return (
    <div className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur lg:hidden">
      <div className="flex h-14 items-center justify-between gap-3 px-4 sm:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-2.5 rounded">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent font-mono text-xs font-semibold text-white"
          >
            {initials(t.profile.name)}
          </span>
          <span className="truncate text-sm font-semibold text-foreground">{t.profile.name}</span>
        </a>
        <div className="flex shrink-0 items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
