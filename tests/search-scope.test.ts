import { afterEach, describe, expect, it, vi } from "vitest";
import { scopeSearch, versionOf } from "../src/lib/search-scope";

afterEach(() => vi.unstubAllGlobals());

function setup(pathname: string) {
  const urls = ["/docs/v1/a/", "/docs/a/", "/docs/v1/b/", "/docs/b/"];
  const search = vi.fn(async (_: string, options?: { limit?: number }) =>
    urls.slice(0, options?.limit).map((href) => ({ href })),
  );
  const api = { search };
  vi.stubGlobal("location", { pathname });
  vi.stubGlobal("window", { __krateSearch: api, addEventListener: vi.fn() });
  scopeSearch("/docs", ["v1"]);
  return api;
}

describe("search scope", () => {
  it("finds the old version in a url", () => {
    expect(versionOf("/docs/v1/a/", "/docs", ["v1"])).toBe("v1");
    expect(versionOf("/docs/v1", "/docs", ["v1"])).toBe("v1");
    expect(versionOf("/docs/v1-notes/", "/docs", ["v1"])).toBe("");
    expect(versionOf("https://a.b/docs/a/", "/docs", ["v1"])).toBe("");
  });

  it("hides old versions on current pages and still fills the limit", async () => {
    const api = setup("/docs/a/");

    expect(await api.search("x", { limit: 2 })).toEqual([
      { href: "/docs/a/" },
      { href: "/docs/b/" },
    ]);
  });

  it("only shows the old version on its own pages", async () => {
    const api = setup("/docs/v1/a/");

    expect(await api.search("x", { limit: 2 })).toEqual([
      { href: "/docs/v1/a/" },
      { href: "/docs/v1/b/" },
    ]);
  });
});

describe("search limit", () => {
  it("looks further when the old version fills the first results", async () => {
    const urls = [
      ...Array.from({ length: 40 }, (_, index) => `/docs/v1/${index}/`),
      "/docs/a/",
    ];
    const api = {
      search: vi.fn(async (_: string, options?: { limit?: number }) =>
        urls.slice(0, options?.limit).map((href) => ({ href })),
      ),
    };
    const search = api.search;
    vi.stubGlobal("location", { pathname: "/docs/a/" });
    vi.stubGlobal("window", { __krateSearch: api, addEventListener: vi.fn() });
    scopeSearch("/docs", ["v1"]);

    expect(await api.search("x", { limit: 8 })).toEqual([{ href: "/docs/a/" }]);
    expect(search.mock.calls.length).toBeLessThan(5);
  });
});
