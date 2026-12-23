import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { defaultLabels } from "../src/lib/options";

const readme = readFileSync("README.md", "utf8");
const types = readFileSync("src/types.ts", "utf8");

const PREFIXED: Record<string, string> = {
  Fonts: "fonts.",
  Radius: "radius.",
  Widths: "widths.",
  Footer: "footer.",
  Announcement: "announcement.",
};

function keysOf(name: string) {
  const body = types.split(`export type ${name} = `)[1].split("\n};")[0];

  return [...body.matchAll(/^ {2}(\w+)\??:/gm)].map((match) => match[1]);
}

describe("options reference", () => {
  it.each([
    "SiteOptions",
    "DocsThemeOptions",
    "LocaleOptions",
    "Colors",
    "Spotlight",
    "Feedback",
    ...Object.keys(PREFIXED),
  ])("describes every option in %s", (name) => {
    const keys = keysOf(name);

    expect(keys.length).toBeGreaterThan(1);
    for (const key of keys) {
      expect(readme).toMatch(
        new RegExp(`^\\| \`${PREFIXED[name] || ""}${key}\` +\\|`, "m"),
      );
    }
  });

  it("lists every label with its default", () => {
    for (const [name, text] of Object.entries(defaultLabels)) {
      const row = readme
        .split("\n")
        .find(
          (line) =>
            line.startsWith(`| \`${name}\``) &&
            (Array.isArray(text) || line.includes(text)),
        );

      expect(row, name).toBeDefined();
    }
  });
});
