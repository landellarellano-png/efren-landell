import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { Providers } from "@/components/providers";
import { Projects } from "@/components/projects";
import type { ProjectMedia } from "@/content/project-media";

// Each test sets the media it needs; the real file keeps Smart Lock empty until assets exist.
const media = vi.hoisted(() => ({ value: {} as Record<string, ProjectMedia> }));
vi.mock("@/content/project-media", () => ({
  get projectMedia() {
    return media.value;
  },
}));

function smartLockCard() {
  render(
    <Providers>
      <Projects index={3} />
    </Providers>,
  );
  const heading = screen.getByRole("heading", { name: /Smart Lock/ });
  return heading.closest("article") as HTMLElement;
}

describe("project media", () => {
  it("shows no media, captions or links when none are set", () => {
    media.value = { "smart-lock": {} };
    const card = smartLockCard();
    expect(within(card).queryByRole("img")).toBeNull();
    expect(within(card).queryByRole("link")).toBeNull();
    expect(card.querySelector("video, figure")).toBeNull();
  });

  it("shows each item once it is added", () => {
    media.value = {
      "smart-lock": {
        photo: { src: "/projects/smart-lock/photo.jpg", width: 1600, height: 1200, alt: { en: "Lock photo", es: "Foto" } },
        diagram: { src: "/projects/smart-lock/tasks.png", width: 1600, height: 900, alt: { en: "Task diagram", es: "Diagrama" } },
        video: { src: "https://www.youtube.com/watch?v=abc" },
        repo: "https://github.com/user/smart-lock",
      },
    };
    const card = smartLockCard();
    expect(within(card).getByRole("img", { name: "Lock photo" })).toBeTruthy();
    expect(within(card).getByRole("img", { name: "Task diagram" })).toBeTruthy();
    expect(within(card).getByRole("link", { name: /Watch demo/ }).getAttribute("href")).toBe(
      "https://www.youtube.com/watch?v=abc",
    );
    expect(within(card).getByRole("link", { name: /Source code/ }).getAttribute("href")).toBe(
      "https://github.com/user/smart-lock",
    );
  });

  it("plays a local video inline instead of linking to it", () => {
    media.value = { "smart-lock": { video: { src: "/projects/smart-lock/demo.mp4" } } };
    const card = smartLockCard();
    expect(card.querySelector("video source")?.getAttribute("src")).toBe("/projects/smart-lock/demo.mp4");
    expect(within(card).queryByRole("link")).toBeNull();
  });
});
