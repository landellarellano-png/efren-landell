"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import type { Lang } from "@/content/types";
import { useLang } from "@/lib/i18n";

export type ToggleVariant = "sidebar" | "default";

const LANGS: Lang[] = ["es", "en"];

const subscribeNoop = () => () => {};

/** true only after hydration, so theme-dependent UI never mismatches the server render. */
function useMounted() {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
}

export function LanguageToggle({ variant = "default" }: { variant?: ToggleVariant }) {
  const { lang, setLang, t } = useLang();
  const frame =
    variant === "sidebar" ? "border-sidebar-border bg-white/5" : "border-border bg-surface";
  const idle =
    variant === "sidebar"
      ? "text-sidebar-muted hover:text-sidebar-foreground"
      : "text-muted hover:text-foreground";

  return (
    <div role="group" aria-label={t.ui.switchLanguage} className={`inline-flex rounded-md border p-0.5 ${frame}`}>
      {LANGS.map((code) => {
        const active = code === lang;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            lang={code}
            className={`rounded px-2.5 py-1 font-mono text-xs font-medium uppercase transition-colors ${
              active ? "bg-accent text-white" : idle
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}

export function ThemeToggle({ variant = "default" }: { variant?: ToggleVariant }) {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useLang();
  const mounted = useMounted();
  const isDark = mounted && resolvedTheme === "dark";

  const styles =
    variant === "sidebar"
      ? "border-sidebar-border bg-white/5 text-sidebar-muted hover:text-sidebar-foreground"
      : "border-border bg-surface text-muted hover:text-foreground";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={t.ui.toggleTheme}
      title={t.ui.toggleTheme}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors ${styles}`}
    >
      {!mounted ? (
        <span className="h-4 w-4" aria-hidden="true" />
      ) : isDark ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
