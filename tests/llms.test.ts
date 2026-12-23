import { describe, expect, it } from "vitest";
import { buildLlms, pageSlugs, parsePage } from "../src/lib/llms";

const site = {
  url: "https://a.b",
  title: "Site",
  routeBase: "/docs",
  defaultLocale: "en",
  locales: ["en", "fr"],
  localeLabels: { fr: "French" },
  oldVersions: ["v1"],
};

describe("llms", () => {
  it("reads slugs from generated pages only", () => {
    expect(
      pageSlugs(
        [
          "C:\\site\\.krate\\gen\\docs.tsx",
          "C:\\site\\.krate\\gen\\fr\\docs\\start.tsx",
          "/site/.krate/gen/docs/guides/index.tsx",
          "/site/src/pages/index.tsx",
        ],
        "/docs",
        ["en", "fr"],
      ),
    ).toEqual(["", "fr/start", "guides"]);
  });

  it("parses frontmatter with quotes and windows line endings", () => {
    const page = parsePage(
      "a.md",
      '---\r\ntitle: "A: b"\r\norder: 2\r\ndraft: true\r\n---\r\n\r\n# A\r\n',
    );

    expect(page).toMatchObject({ title: "A: b", order: 2, draft: true });
    expect(page.body).toBe("# A");
  });

  it("orders pages, links translations and leaves out old versions and drafts", () => {
    const pages = [
      parsePage("b.md", "---\ntitle: B\norder: 2\n---\nText"),
      parsePage("a.md", "---\ntitle: A\norder: 1\n---\n# A\n\nText"),
      parsePage("draft.md", "---\ntitle: Draft\ndraft: true\n---\n"),
      parsePage("v1/a.md", "---\ntitle: Old\n---\n"),
      parsePage("fr/a.md", "---\ntitle: Fr\ndescription: D\n---\n"),
    ];
    const { index, full } = buildLlms(pages, site);

    expect(index).toBe(
      "# Site\n\n## Docs\n\n- [A](https://a.b/docs/a/)\n- [B](https://a.b/docs/b/)\n\n## French\n\n- [Fr](https://a.b/fr/docs/a/): D\n",
    );
    expect(full).toBe(
      "# Site\n\n---\n\n# A\n\nURL: https://a.b/docs/a/\n\nText\n\n---\n\n# B\n\nURL: https://a.b/docs/b/\n\nText\n",
    );
  });
});
