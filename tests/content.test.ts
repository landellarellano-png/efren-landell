import { describe, expect, it } from "vitest";
import { es } from "@/content/es";
import { en } from "@/content/en";
import { initials } from "@/components/sidebar";

describe("content dictionaries", () => {
  it("es and en have the same structure (same number of items per section)", () => {
    expect(en.experience.length).toBe(es.experience.length);
    expect(en.projects.length).toBe(es.projects.length);
    expect(en.skills.length).toBe(es.skills.length);
    expect(en.education.length).toBe(es.education.length);
    expect(en.about.focusAreas.length).toBe(es.about.focusAreas.length);
    expect(en.contact.map((c) => c.kind)).toEqual(es.contact.map((c) => c.kind));
  });

  it("never exposes the phone number", () => {
    const all = JSON.stringify({ es, en });
    expect(all).not.toMatch(/669|\+52/);
  });

  it("uses a mailto link for email", () => {
    for (const dict of [es, en]) {
      const email = dict.contact.find((c) => c.kind === "email");
      expect(email?.href).toMatch(/^mailto:/);
    }
  });
});

describe("initials", () => {
  it("takes the first letter of the first two words", () => {
    expect(initials("Efrén Landell Arellano")).toBe("EL");
    expect(initials("  ana   maría ")).toBe("AM");
  });
});
