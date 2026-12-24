import { describe, expect, it } from "vitest";
import { feedbackUrl } from "../src/lib/feedback-url";
import { fill } from "../src/lib/fill";
import { formatDate } from "../src/lib/format-date";
import { prePaint } from "../src/lib/head";
import { defaultLabels } from "../src/lib/options";
import { socialName } from "../src/lib/social-name";
import { translateLink } from "../src/lib/translate";

describe("formatDate", () => {
  it("formats ISO dates", () => {
    expect(formatDate("2026-01-05T23:59:00Z", defaultLabels.months)).toBe(
      "5 January 2026",
    );
  });
});

describe("feedbackUrl", () => {
  it("opens a prefilled issue or discussion", () => {
    expect(feedbackUrl({ repo: "a/b" }, "Tabs & steps", true)).toBe(
      "https://github.com/a/b/issues/new?title=Docs%20feedback%20(helpful)%3A%20Tabs%20%26%20steps&body=Page%3A%20Tabs%20%26%20steps",
    );
    expect(
      feedbackUrl({ repo: "a/b", discussions: true }, "Tabs", false),
    ).toContain("/discussions/new?title=Docs%20feedback%20(not%20helpful)");
  });
});

describe("prePaint", () => {
  it("only reads the system setting when it is the default", () => {
    expect(prePaint("theme", "system")).toContain("prefers-color-scheme");
    expect(prePaint("theme", "dark")).not.toContain("prefers-color-scheme");
  });
});

describe("fill", () => {
  it("inserts values exactly as they are", () => {
    expect(
      fill("{page} | {site}", {
        page: "Use $& and $' in {site}",
        site: "Docs",
      }),
    ).toBe("Use $& and $' in {site} | Docs");
    expect(fill("{other}", {})).toBe("{other}");
  });
});

describe("socialName", () => {
  it("uses the icon, or the address without one", () => {
    expect(socialName({ icon: "mingcute:github-fill" })).toBe("github");
    expect(socialName({ url: "https://www.example.com/me" })).toBe(
      "example.com",
    );
    expect(socialName({ url: "mailto:me@example.com" })).toBe("me@example.com");
  });
});

describe("translateLink", () => {
  it("only moves docs pages that are translated", () => {
    const move = (link: string) => translateLink(link, "fr", ["/docs/a"]);

    expect(["/docs/a/#b", "/docs/c", "/blog", "https://a.b"].map(move)).toEqual(
      ["/fr/docs/a/#b", "/docs/c", "/blog", "https://a.b"],
    );
    expect(translateLink("/docs/a", "fr", undefined)).toBe("/docs/a");
  });

  it("keeps old versions when every page is translated", () => {
    expect(translateLink("/docs/a", "fr", true, ["v1"])).toBe("/fr/docs/a");
    expect(translateLink("/docs/v1/a", "fr", true, ["v1"])).toBe("/docs/v1/a");
  });
});
