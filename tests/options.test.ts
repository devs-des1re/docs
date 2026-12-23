import { beforeAll, describe, expect, it } from "vitest";
import { activeLink } from "../src/lib/active-link";
import { defaultLabels, defineSite, resolveOptions } from "../src/lib/options";
import { createFixture } from "./fixture";

describe("resolveOptions", () => {
  it("fills in every label", () => {
    const { labels } = resolveOptions({ labels: { next: "Onward" } });

    expect(labels).toEqual({ ...defaultLabels, next: "Onward" });
  });

  it("merges each language over the base options", () => {
    const { locales } = resolveOptions({
      nav: [{ text: "Guide", link: "/docs" }],
      labels: { next: "Onward", menu: "Open" },
      locales: { fr: { labels: { next: "Suivant" } } },
    });

    expect(locales?.fr.nav).toHaveLength(1);
    expect(locales?.fr.labels.next).toBe("Suivant");
    expect(locales?.fr.labels.menu).toBe("Open");
  });

  it("gives the same result when run twice", () => {
    const once = resolveOptions({
      colors: { dark: { accent: "#f00" } },
      locales: { fr: { labels: { next: "Suivant" } } },
    });

    expect(resolveOptions(once)).toEqual(once);
  });

  it("writes no css when nothing is customised", () => {
    expect(resolveOptions({}).css).toBe("");
  });

  it("keeps css inside its style tag", () => {
    const { css } = resolveOptions({ fonts: { sans: "</style>" } });

    expect(css).not.toContain("<");
  });
});

describe("defineSite", () => {
  it("shares the site url with the theme", () => {
    const site = defineSite({ title: "Docs", url: "https://example.com" });

    expect(site.theme.url).toBe("https://example.com");
  });
});

describe("activeLink in dropdowns", () => {
  it("finds the nested link", () => {
    const links = [
      { text: "Guide", link: "/docs" },
      { text: "More", items: [{ text: "API", link: "/docs/api" }] },
    ];

    expect(activeLink(links, "/docs/api/users")).toBe("/docs/api");
  });
});

describe("customised site", () => {
  const site = createFixture("options");
  let html = "";

  beforeAll(() => {
    site.write(
      "src/site.ts",
      `import { defineSite } from "@devs-des1re/docs/site";

export const site = defineSite({
  title: "Custom",
  url: "https://example.com",
  home: "/docs/",
  versions: { current: "v2", versions: ["v2", "v1"] },
  theme: {
    titleTemplate: "{site}: {page}",
    logo: { light: "/logo.png", dark: "/logo.png?dark" },
    colors: {
      dark: { accent: "#ff8800", textSoft: "#cccccc" },
      light: { accent: "#884400", accentHover: "#663300" },
    },
    fonts: { url: false, sans: '"Test Sans", sans-serif', mono: "Test Mono" },
    radius: { lg: "3px" },
    widths: { sidebar: "20rem" },
    spotlight: { color: "#ff8800", strength: 2, size: 0.5, grain: false },
    tokens: { "--space-md": "2rem" },
    search: false,
    sidebar: false,
    toc: { levels: [2, 2] },
    tags: false,
    copyPage: false,
    labels: { editPage: "Improve this page", notFoundTitle: "Lost" },
  },
});
`,
    );
    site.build();
    html = site.page("docs/guides/writing");
  }, 120_000);

  it("writes tokens for both modes", () => {
    expect(html).toContain('--font-sans:"Test Sans", sans-serif');
    expect(html).toContain("--color-accent:#ff8800");
    expect(html).toContain("--color-text-soft:#cccccc");
    expect(html).toContain('html:root[data-theme="light"]{');
    expect(html).toContain("--color-accent-hover:#663300");
    expect(html).toContain("--docs-sidebar-width:20rem");
    expect(html).toContain("--radius-lg:3px");
    expect(html).toContain("--light-strength:2");
    expect(html).toContain("--light-mask:none");
    expect(html).toContain("--space-md:2rem");
  });

  it("styles the 404 page too", () => {
    const lost = site.read("dist/404.html");

    expect(lost).toContain("--color-accent:#ff8800");
    expect(lost).toMatch(/<h1[^>]*>Lost</);
  });

  it("changes the title and font", () => {
    expect(html).toContain("<title>Custom: Writing pages</title>");
    expect(html).not.toContain("fontshare");
  });

  it("removes the parts that are turned off", () => {
    expect(html).not.toContain("krate-docs-search-trigger");
    expect(html).not.toContain("docs-side ");
    expect(html).not.toContain('aria-label="Documentation"');
    expect(html).not.toContain("aria-label=Documentation");
    expect(html).not.toContain("Copy page");
    expect(html).not.toContain("docs-tags");
  });

  it("limits the contents list to the chosen levels", () => {
    expect(html).toMatch(/data-depth="?2/);
    expect(html).not.toMatch(/data-depth="?3/);
  });

  it("uses custom labels", () => {
    expect(html).toContain("Improve this page");
  });
});
