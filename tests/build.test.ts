import { readFileSync } from "node:fs";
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
    expect(page("")).toContain("https://github.com/devs-des1re/docs");
  });

  it("lists nested pages and marks the current one", () => {
    const html = page("guides/writing/");
    const current = html.match(/<a[^>]*aria-current="?page"?[^>]*>/g) ?? [];

    expect(current).toHaveLength(1);
    expect(current[0]).toContain("/docs/guides/writing");
  });

  it("links to the next page", () => {
    expect(page("")).toMatch(/rel="?next"?/);
  });
});
