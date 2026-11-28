"use client";

import { Send } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { ContactIcon } from "./icons";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function Contact({ index }: { index: number }) {
  const { t } = useLang();
  const email = t.contact.find((link) => link.kind === "email");

  return (
    <Section id="contact" index={index} title={t.ui.contactHeading}>
      <Reveal className="rounded-lg border border-border bg-surface p-6 sm:p-8">
        <p className="max-w-xl text-base leading-relaxed text-muted">{t.ui.contactText}</p>
        {email ? (
          <a
            href={email.href}
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent/90"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            {t.ui.contactCta}
          </a>
        ) : null}
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-6 text-sm">
          {t.contact.map((link) => (
            <li key={link.kind}>
              <a
                href={link.href}
                {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex items-center gap-2 rounded text-muted transition-colors hover:text-accent"
              >
                <ContactIcon kind={link.kind} className="h-4 w-4 shrink-0" />
                <span className="break-all">{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
