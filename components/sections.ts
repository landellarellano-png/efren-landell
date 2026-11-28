import type { UILabels } from "@/content/types";

export const SECTION_IDS = ["about", "experience", "projects", "skills", "education", "contact"] as const;

export type SectionId = (typeof SECTION_IDS)[number] & keyof UILabels["nav"];
