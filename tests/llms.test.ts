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

describe("frontmatter", () => {
  const parse = (lines: string) =>
    parsePage("a.md", `---\n${lines}\n---\nText`);

  it("reads values over several lines", () => {
    expect(
      parse("description: >\n  One\n  two\n\n  three\ntitle: A").description,
    ).toBe("One two three");
    expect(parse("description: One\n  two\ntitle: A")).toMatchObject({
      description: "One two",
      title: "A",
    });
  });

  it("leaves out comments and unescapes quotes", () => {
    expect(parse("title: A # note\ndraft: true # soon")).toMatchObject({
      title: "A",
      draft: true,
    });
    expect(parse('title: "A # \\"b\\"" # note').title).toBe('A # "b"');
    expect(parse("title: 'It''s'").title).toBe("It's");
    expect(parse("title: C#").title).toBe("C#");
  });

  it("ignores a byte order mark and an invalid order", () => {
    const page = parsePage(
      "a.md",
      "\uFEFF---\ndraft: true\norder: first\n---\nText",
    );

    expect(page).toMatchObject({ draft: true, order: 999, body: "Text" });
  });

  it("leaves out trailing slashes when the site does", () => {
    const { index } = buildLlms(
      [parsePage("index.md", ""), parse("title: A")],
      {
        ...site,
        trailingSlash: false,
      },
    );

    expect(index).toContain("(https://a.b/docs)");
    expect(index).toContain("(https://a.b/docs/a)");
  });
});
