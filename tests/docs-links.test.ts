import { describe, expect, it } from "vitest";
import {
  crumbHref,
  docsBase,
  hasCurrentVersion,
  isOldVersion,
  navHref,
  sidebarPaths,
} from "../src/lib/docs-links";

const old = {
  locale: "en",
  defaultLocale: "en",
  version: "v1",
  currentVersion: "v2",
  versions: [
    { code: "v2", label: "v2", url: "/docs/start/" },
    { code: "v1", label: "v1", url: "/docs/v1/start/" },
  ],
};
const french = {
  locale: "fr",
  defaultLocale: "en",
  version: "v2",
  currentVersion: "v2",
};

describe("docsBase", () => {
  it("adds the old version or the language", () => {
    expect(docsBase("/docs", undefined)).toBe("/docs");
    expect(docsBase("/docs", old)).toBe("/docs/v1");
    expect(docsBase("/docs", french)).toBe("/fr/docs");
  });
});

describe("versions", () => {
  it("knows an old version from the current one", () => {
    expect(isOldVersion(old)).toBe(true);
    expect(isOldVersion(french)).toBe(false);
    expect(isOldVersion(undefined)).toBe(false);
  });

  it("knows if the page exists in the current version", () => {
    expect(hasCurrentVersion(old, "/docs", "start")).toBe(true);
    expect(hasCurrentVersion(old, "/docs", "removed")).toBe(false);
    expect(hasCurrentVersion(french, "/docs", "start")).toBe(false);
  });
});

describe("links", () => {
  const sidebar = [
    { title: "Start", url: "/fr/docs/start/" },
    {
      title: "Guides",
      url: "",
      indexURL: "/fr/docs/guides/",
      children: [{ title: "Writing", url: "/fr/docs/guides/writing/" }],
    },
  ];

  it("collects nested sidebar paths", () => {
    expect(sidebarPaths(sidebar)).toEqual([
      "/fr/docs/start",
      "/fr/docs/guides",
      "/fr/docs/guides/writing",
    ]);
  });

  it("moves nav links that exist in the language and keeps the rest", () => {
    const links = ["/docs/start#a", "/docs/other", "/blog", "https://a.b"];

    expect(
      links.map((link) => navHref(link, "/docs", "/fr/docs", sidebar)),
    ).toEqual(["/fr/docs/start#a", "/docs/other", "/blog", "https://a.b"]);
  });

  it("keeps breadcrumbs inside the old version", () => {
    const old = [{ title: "Guides", url: "/docs/v1/guides/" }];
    const href = (url: string) => crumbHref(url, "/docs", "/docs/v1", old);

    expect(href("/docs/guides/")).toBe("/docs/v1/guides/");
    expect(href("/docs/gone/")).toBe("");
    expect(crumbHref("/fr/docs/a/", "/docs", "/fr/docs", [])).toBe(
      "/fr/docs/a/",
    );
  });
});
