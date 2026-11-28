"use client";

import { useLang } from "@/lib/i18n";
import { About } from "./about";
import { Contact } from "./contact";
import { Education } from "./education";
import { ExperienceTimeline } from "./experience-timeline";
import { MobileBar } from "./mobile-bar";
import { Projects } from "./projects";
import { Sidebar } from "./sidebar";
import { Skills } from "./skills";

/** Client layout: sidebar (static header on mobile, fixed column on lg+) and scrolling content. */
export function SiteShell() {
  const { t } = useLang();
  return (
    <div id="top" className="min-h-screen w-full bg-background text-foreground">
      <MobileBar />
      <Sidebar />
      <div className="lg:pl-80">
        <main className="mx-auto w-full max-w-3xl px-4 sm:px-8 lg:px-12">
          <About index={1} />
          <ExperienceTimeline index={2} />
          <Projects index={3} />
          <Skills index={4} />
          <Education index={5} />
          <Contact index={6} />
        </main>
        <footer className="border-t border-border">
          <div className="mx-auto max-w-3xl px-4 py-8 font-mono text-xs text-muted sm:px-8 lg:px-12">
            {t.ui.footer}
          </div>
        </footer>
      </div>
    </div>
  );
}
