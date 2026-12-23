import { describe, expect, it } from "vitest";
import { feedbackUrl } from "../src/lib/feedback-url";
import { formatDate } from "../src/lib/format-date";
import { prePaint } from "../src/lib/head";
import { defaultLabels } from "../src/lib/options";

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
