import { describe, expect, it } from "vitest";
import { es } from "@/content/es";
import { en } from "@/content/en";
import { initials } from "@/components/sidebar";
import { projectMedia } from "@/content/project-media";
import { siteConfig } from "@/lib/site";

describe("content dictionaries", () => {
  it("es and en have the same structure (same number of items per section)", () => {
    expect(en.experience.length).toBe(es.experience.length);
    expect(en.projects.length).toBe(es.projects.length);
    expect(en.skills.length).toBe(es.skills.length);
    expect(en.education.length).toBe(es.education.length);
    expect(en.languages.items.length).toBe(es.languages.items.length);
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

describe("focus on embedded systems, test and Python", () => {
  const all = JSON.stringify({ es, en, siteConfig });

  it("drops the old AI/backend positioning", () => {
    for (const phrase of [
      /AI Software Engineer/i,
      /production[- ]ready/i,
      /listos? para producción/i,
      /LLMs?\b/,
      /Generative AI/i,
      /IA Generativa/i,
    ]) {
      expect(all).not.toMatch(phrase);
    }
  });

  it("uses the approved headline", () => {
    expect(en.profile.title).toBe("Engineer | Embedded Systems, Test & Python");
    expect(siteConfig.title).toBe(en.profile.title);
  });

  it("lists projects in the approved order, the same in both languages, without the Infosys training", () => {
    expect(en.projects.map((p) => p.id)).toEqual(["smart-lock", "synthetic-potholes", "data-ml-aws"]);
    expect(es.projects.map((p) => p.id)).toEqual(en.projects.map((p) => p.id));
    expect(en.projects.some((p) => /Infosys/.test(p.org))).toBe(false);
  });

  it("does not name an unconfirmed board model", () => {
    expect(all).not.toMatch(/MCXA153|RW612/i);
  });
});

describe("project media", () => {
  const ids = new Set(en.projects.map((p) => p.id));

  it("only refers to existing projects", () => {
    for (const id of Object.keys(projectMedia)) expect(ids.has(id), id).toBe(true);
  });

  it("has no empty or placeholder values", () => {
    for (const [id, media] of Object.entries(projectMedia)) {
      for (const image of [media.photo, media.diagram]) {
        if (!image) continue;
        expect(image.src, id).toMatch(/^\/\S+\.(png|jpe?g|webp|avif|svg)$/i);
        expect(image.width, id).toBeGreaterThan(0);
        expect(image.height, id).toBeGreaterThan(0);
        expect(image.alt.en.trim(), id).not.toBe("");
        expect(image.alt.es.trim(), id).not.toBe("");
      }
      if (media.video) expect(media.video.src, id).toMatch(/^(\/\S+\.(mp4|webm)|https:\/\/\S+)$/i);
      if (media.repo !== undefined) {
        expect(media.repo, id).toMatch(/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/);
        expect(media.repo, id).not.toMatch(/NOMBRE|REPO-NAME|example/i);
      }
    }
  });
});

describe("initials", () => {
  it("takes the first letter of the first two words", () => {
    expect(initials("Efrén Landell Arellano")).toBe("EL");
    expect(initials("  ana   maría ")).toBe("AM");
  });
});
