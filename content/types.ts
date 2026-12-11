// Shared content contract. Both content/es.ts and content/en.ts export a `SiteContent`.
// UI components read ONLY from this shape (via useLang().t); never hardcode copy in components.

export type Lang = "es" | "en";

export interface Profile {
  name: string; // "Efrén Landell Arellano"
  title: string; // "Engineer | Embedded Systems, Test & Python"
  tagline: string; // short line under title, e.g. "Embedded · System Test · Python"
  location: string; // "Zapopan, Jalisco, México"
  availability: string; // e.g. "Open to opportunities"
}

export interface ContactLink {
  kind: "email" | "linkedin" | "github";
  label: string; // visible text
  href: string; // mailto: or https:// (placeholders allowed for linkedin/github)
}

export interface Experience {
  role: string;
  company: string;
  period: string; // "2025"
  type?: string; // e.g. "Contractor"
  highlights: string[]; // 1-3 bullets
  tags: string[]; // tech chips
}

export interface Project {
  /** Stable key, shared by both languages. Links the card to its entry in content/project-media.ts. */
  id: string;
  title: string;
  org: string; // e.g. "ITESO · Final Project"
  description: string;
  highlights: string[];
  tags: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  detail?: string;
}

export interface UILabels {
  nav: { about: string; experience: string; projects: string; skills: string; education: string; contact: string };
  downloadCv: string;
  switchLanguage: string; // aria-label for language toggle
  toggleTheme: string; // aria-label for theme toggle
  contactHeading: string;
  contactText: string;
  contactCta: string;
  footer: string; // e.g. "© 2026 Efrén Landell Arellano"
  /** Labels for the optional project media and links (only shown when that media exists). */
  projectMedia: { photo: string; diagram: string; video: string; watchVideo: string; repo: string };
}

export interface SiteContent {
  profile: Profile;
  about: { heading: string; paragraphs: string[]; focusAreas: string[] };
  experience: Experience[];
  projects: Project[];
  skills: SkillGroup[];
  education: Education[];
  /** Shown as the last card of the Education section. */
  languages: { heading: string; items: string[] };
  contact: ContactLink[];
  ui: UILabels;
}
