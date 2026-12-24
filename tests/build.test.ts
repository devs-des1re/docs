import { globSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const page = (path: string) =>
  readFileSync(`playground/dist/docs/${path}index.html`, "utf8");

describe("built playground", () => {
  it("titles and describes each page", () => {
    const html = page("getting-started/");

    expect(html).toContain("<title>Getting started | Playground</title>");
    expect(html).toContain("Install the theme and add it to a config.");
  });

  it("renders the heading once", () => {
    expect(page("getting-started/").match(/<h1/g)).toHaveLength(1);
  });

  it("renders nav links from the theme options", () => {
    expect(page("")).toMatch(/docs-navbar-link[^>]*><span>Guide</);
  });

  it("lists nested pages and marks the current one", () => {
    const html = page("guides/writing/");
    const current = (
      html.match(/<a[^>]*aria-current="?page"?[^>]*>/g) ?? []
    ).filter((link) => link.includes("docs-sidebar-link"));

    expect(current).toHaveLength(3);
    for (const link of current) {
      expect(link).toContain("/docs/guides/writing");
    }
  });

  it("marks the nav link for the current section", () => {
    expect(page("guides/writing/")).toMatch(
      /docs-menu-trigger docs-menu-current[\s\S]{0,400}?<span>Writing</,
    );
  });

  it("links to the next page", () => {
    expect(page("")).toMatch(/rel="?next"?/);
  });

  it("shows the edit link and last updated date", () => {
    const html = page("getting-started/");

    expect(html).toContain(
      "/edit/main/playground/src/content/docs/getting-started.md",
    );
    expect(html).toMatch(/Last updated[\s\S]{0,80}\d{1,2} \w+ \d{4}/);
  });

  it("renders hero pages with one heading and no contents list", () => {
    const html = page("overview/");

    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html).not.toContain("docs-toc-menu");
  });

  it("loads the font and colour mode script on every page", () => {
    const files = globSync("playground/dist/**/*.html");

    expect(files.length).toBeGreaterThan(8);
    for (const file of files) {
      const html = readFileSync(file, "utf8");

      expect(html.match(/docs-prepaint/g), file).toHaveLength(1);
      expect(html, file).toContain("data-platform");
      expect(html, file).toContain("api.fontshare.com");
    }
  });

  it("shows the button, announcement and footer", () => {
    const html = page("");

    expect(html).toMatch(/docs-cta"? href="?\/docs\/getting-started/);
    expect(html).toContain("Version 2 is out.");
    expect(html).toContain("Released under the MIT License.");
  });

  it("keeps their links inside the old version", () => {
    const html = page("v1/");
    const footer = html.slice(html.indexOf("docs-site-footer"));

    expect(html).toMatch(/docs-cta"? href="?\/docs\/v1\/getting-started/);
    expect(html).toMatch(
      /href="?\/docs\/v1\/getting-started[^>]*>See what is new/,
    );
    expect(footer).toMatch(/href="?\/docs\/v1\/guides\/writing/);
  });

  it("translates built-in text", () => {
    const html = readFileSync("playground/dist/fr/docs/index.html", "utf8");

    expect(html).toContain("Rechercher");
    expect(html).toContain("Copier la page");
    expect(html).toMatch(/docs-cta"? href="?\/fr\/docs\/getting-started/);
    expect(html).not.toContain("Copy page");
  });
});
