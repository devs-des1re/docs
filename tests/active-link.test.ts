import { describe, expect, it } from "vitest";
import { activeLink } from "../src/lib/active-link";

const links = [
  { text: "Home", link: "/" },
  { text: "Docs", link: "/docs" },
  { text: "API", link: "/docs/api/" },
  { text: "GitHub", link: "https://github.com/docs" },
];

describe("activeLink", () => {
  it("prefers the most specific link", () => {
    expect(activeLink(links, "/docs/api/users")).toBe("/docs/api/");
    expect(activeLink(links, "/docs/start")).toBe("/docs");
  });

  it("matches whole path segments", () => {
    expect(activeLink(links, "/docs-old")).toBe("");
  });

  it("marks the home link only on the home page", () => {
    expect(activeLink(links, "/")).toBe("/");
    expect(activeLink(links, "/blog")).toBe("");
  });
});
