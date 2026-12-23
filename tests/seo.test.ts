import { existsSync, globSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const SITE = "https://example.com";
const DIST = "playground/dist";

const read = (path: string) => readFileSync(`${DIST}/${path}`, "utf8");
const page = (path: string) => read(`${path}index.html`);
const head = (html: string) => html.slice(0, html.indexOf("</head>"));
const count = (html: string, pattern: RegExp) =>
  (head(html).match(pattern) ?? []).length;
const data = (html: string) =>
  [
    ...html.matchAll(
      /<script type="?application\/ld\+json"?>([\s\S]*?)<\/script>/g,
    ),
  ].map((match) => JSON.parse(match[1]));
const pages = globSync(`${DIST}/**/index.html`).map((file) =>
  file.replace(/\\/g, "/").slice(DIST.length + 1, -"index.html".length),
);

describe("every page", () => {
  it.each(pages)("has one complete set of tags: /%s", (path) => {
    const html = page(path);

    expect(count(html, /<title>[^<]+<\/title>/g)).toBe(1);
    expect(count(html, /<meta name="?description"? content=/g)).toBe(1);
    expect(count(html, /property="?og:title/g)).toBe(1);
    expect(count(html, /property="?og:description/g)).toBe(1);
    expect(count(html, /property="?og:type/g)).toBe(1);
    expect(count(html, /name="?twitter:card/g)).toBe(1);
    expect(count(html, /rel="?canonical/g)).toBe(1);
    expect(head(html)).toContain(`href="${SITE}/${path}"`);
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(() => data(html)).not.toThrow();
  });

  it("only links to pages that exist", () => {
    for (const path of pages) {
      for (const [, link] of page(path).matchAll(
        /<a[^>]*?href="?(\/[^"\s>#?]*)/g,
      )) {
        const target = `${DIST}${link.replace(/\/$/, "")}`;
        expect(existsSync(`${target}/index.html`), `${path}: ${link}`).toBe(
          true,
        );
      }
    }
  });
});

describe("structured data", () => {
  it("describes the site on the home page", () => {
    expect(data(page(""))).toContainEqual(
      expect.objectContaining({ "@type": "WebSite", url: `${SITE}/` }),
    );
  });

  it("lists breadcrumbs on nested pages", () => {
    const list = data(page("docs/guides/writing/")).find(
      (item) => item["@type"] === "BreadcrumbList",
    );

    expect(list.itemListElement).toEqual([
      expect.objectContaining({ item: `${SITE}/docs/guides/`, position: 1 }),
      expect.objectContaining({ name: "Writing pages", position: 2 }),
    ]);
  });
});

describe("languages", () => {
  it("sets the language and links both translations", () => {
    const html = page("fr/docs/getting-started/");

    expect(html).toMatch(/<html lang="?fr/);
    expect(count(html, /hreflang="?(en|fr|x-default)/gi)).toBe(3);
    expect(html).toMatch(/href="?\/fr\/docs[" ][^>]*docs-navbar-title/);
    expect(html).toMatch(
      /docs-navbar-link"? href="?\/fr\/docs\/getting-started[" ]/,
    );
  });
});

describe("versions", () => {
  it("shows the banner and hides duplicates of current pages from search engines", () => {
    const html = page("docs/v1/getting-started/");

    expect(html).toContain("Read this page in v2");
    expect(head(html)).toMatch(/name="?robots"? content="?noindex/);
  });

  it("keeps pages that only the old version has", () => {
    const html = page("docs/v1/removed/");

    expect(html).toContain("Go to the v2 docs");
    expect(head(html)).not.toContain("noindex");
  });

  it("keeps links and breadcrumbs inside the old version", () => {
    const html = page("docs/v1/guides/writing/");
    const crumbs = html.slice(html.indexOf("docs-breadcrumbs"));

    expect(html).toMatch(
      /href="?\/docs\/v1\/guides\/writing[" ][^>]*docs-menu-link/,
    );
    expect(crumbs.slice(0, crumbs.indexOf("</nav>"))).toMatch(
      /href="?\/docs\/v1\/guides\/[" >]/,
    );
  });

  it("uses the old version in breadcrumb data", () => {
    const list = data(page("docs/v1/guides/writing/")).find(
      (item) => item["@type"] === "BreadcrumbList",
    );

    expect(list.itemListElement[0].item).toBe(`${SITE}/docs/v1/guides/`);
  });

  it("has no banner on current pages", () => {
    expect(page("docs/")).not.toContain("docs-version-banner");
  });
});

describe("site files", () => {
  it("lists indexable pages in the sitemap", () => {
    const sitemap = read("sitemap.xml");

    expect(sitemap).toContain(`${SITE}/fr/docs/getting-started/`);
    expect(sitemap).toContain(`${SITE}/docs/v1/removed/`);
    expect(sitemap).not.toContain(`${SITE}/docs/v1/getting-started/`);
    expect(sitemap).not.toContain("404");
  });

  it("points robots to the sitemap", () => {
    expect(read("robots.txt")).toContain(`Sitemap: ${SITE}/sitemap.xml`);
  });

  it("writes llms files with working links", () => {
    const links = [...read("llms.txt").matchAll(/\]\((.*?)\)/g)];

    expect(links.length).toBeGreaterThan(5);
    for (const [, link] of links) {
      expect(existsSync(`${DIST}${link.slice(SITE.length)}index.html`)).toBe(
        true,
      );
    }
    expect(read("llms-full.txt")).toContain("```bash\nnpm install");
  });
});
