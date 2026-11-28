import { describe, expect, it } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Providers } from "@/components/providers";
import { SiteShell } from "@/components/site-shell";
import { es } from "@/content/es";
import { en } from "@/content/en";

function renderSite() {
  return render(
    <Providers>
      <SiteShell />
    </Providers>,
  );
}

/** Fails if the element, or any animated ancestor, is stuck invisible. */
function expectVisible(el: HTMLElement) {
  for (let node: HTMLElement | null = el; node; node = node.parentElement) {
    expect(node.style.opacity, `"${el.textContent}" is hidden by opacity:0`).not.toBe("0");
  }
}

function texts(): string[] {
  return [
    ...es.about.focusAreas,
    ...es.skills.map((g) => g.category),
    ...es.experience.map((j) => j.role),
    ...es.projects.map((p) => p.title),
    ...es.education.map((e) => e.degree),
  ];
}

function textsEn(): string[] {
  return [
    ...en.about.focusAreas,
    ...en.skills.map((g) => g.category),
    ...en.experience.map((j) => j.role),
    ...en.projects.map((p) => p.title),
    ...en.education.map((e) => e.degree),
  ];
}

function expectAllVisible(list: string[]) {
  const main = screen.getByRole("main");
  for (const text of list) {
    for (const el of within(main).getAllByText(text)) expectVisible(el);
  }
}

describe("language switch", () => {
  it("renders Spanish by default with every item visible", async () => {
    renderSite();
    expect(document.documentElement.lang).toBe("es");
    await waitFor(() => expectAllVisible(texts()));
  });

  it("keeps every item visible after switching to English and back", async () => {
    const user = userEvent.setup();
    renderSite();

    await user.click(screen.getAllByRole("button", { name: "en" })[0]);
    expect(document.documentElement.lang).toBe("en");
    await waitFor(() => expectAllVisible(textsEn()));

    await user.click(screen.getAllByRole("button", { name: "es" })[0]);
    expect(document.documentElement.lang).toBe("es");
    await waitFor(() => expectAllVisible(texts()));
  });

  it("remembers the chosen language", async () => {
    const user = userEvent.setup();
    renderSite();
    await user.click(screen.getAllByRole("button", { name: "en" })[0]);
    expect(window.localStorage.getItem("lang")).toBe("en");
  });
});
