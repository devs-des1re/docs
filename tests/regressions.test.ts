import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { openSite } from "./browser";
import { createFixture } from "./fixture";

const START = "/docs/getting-started/";
const fixture = createFixture("regressions");
let site: Awaited<ReturnType<typeof openSite>>;

function edit(path: string, changes: [string, string][]) {
  let code = fixture.read(path);
  for (const [from, to] of changes) {
    expect(code).toContain(from);
    code = code.replace(from, () => to);
  }
  fixture.write(path, code);
}

beforeAll(async () => {
  edit("src/site.ts", [
    ["socials: [", 'socials: [{ url: "https://social.example" },'],
    [
      "theme: {",
      'theme: { tokens: { "--color-hover": "rgb(1, 2, 3)", "--color-line": "rgb(4, 5, 6)" }, colors: { light: { line: "rgb(7, 8, 9)" } },',
    ],
    ["fr: {", 'fr: { translated: ["/docs", "/docs/getting-started"],'],
    [
      'announcement: { text: "La version 2 est disponible." }',
      'announcement: { text: "La version 2 est disponible.", dismissible: true }',
    ],
    ["labels: {", 'labels: { close: "Fermer",'],
  ]);
  fixture.write(
    "src/pages/fr/index.tsx",
    fixture
      .read("src/pages/index.tsx")
      .replace("../site", "../../site")
      .replace("site={site}", 'site={site} locale="fr"'),
  );
  fixture.write(
    "src/pages/lost.tsx",
    fixture
      .read("src/pages/404.tsx")
      .replace("site={site}", 'site={site} locale="fr"'),
  );
  fixture.write(
    "src/content/docs/dollar.md",
    '---\ntitle: "Using $& and $\' here"\ndescription: Symbols.\n---\n\nText.\n',
  );
  fixture.build();
  site = await openSite(`${fixture.root}/dist`);
}, 120_000);
afterAll(() => site?.close());

describe("titles", () => {
  it("keeps dollar signs", async () => {
    const { page, close } = await site.visit("/docs/dollar/");

    expect(await page.title()).toBe("Using $& and $' here | Playground");
    await close();
  }, 30_000);
});

describe("tokens", () => {
  it.each([
    ["dark", "rgb(4, 5, 6)"],
    ["light", "rgb(7, 8, 9)"],
  ] as const)(
    "apply in %s mode, below colours",
    async (colorScheme, line) => {
      const { page, close } = await site.visit("/docs/", { colorScheme });
      const token = (name: string) =>
        page.evaluate(
          (key) =>
            getComputedStyle(document.documentElement).getPropertyValue(key),
          name,
        );

      expect(await token("--color-hover")).toBe("rgb(1, 2, 3)");
      expect(await token("--color-line")).toBe(line);
      await close();
    },
    30_000,
  );
});

describe("translated pages outside the docs", () => {
  it("link to translated docs and keep the rest", async () => {
    const { page, close } = await site.visit("/fr/");
    const href = (selector: string) =>
      page.locator(selector).first().getAttribute("href");

    expect(await href(".docs-navbar-title")).toBe("/fr/");
    expect(await href(".docs-navbar-link")).toBe("/fr/docs/getting-started");
    expect(await href(".docs-cta")).toBe("/fr/docs/getting-started");
    expect(await href(".docs-hero-actions a")).toBe("/fr/docs/getting-started");
    expect(await href(".docs-feature-link")).toBe("/docs/guides/writing");
    await page.goto("/lost/");
    expect(await href(".docs-not-found a")).toBe("/fr/docs/");
    expect(await href(".docs-navbar-title")).toBe("/fr/docs/");
    await page.goto("/");
    expect(await href(".docs-navbar-title")).toBe("/");
    expect(await href(".docs-navbar-link")).toBe("/docs/getting-started");
    await close();
  }, 30_000);
});

describe("names for screen readers", () => {
  it("translates the close button", async () => {
    const { page, close } = await site.visit("/fr/docs/");

    await expect
      .poll(() => page.locator(".docs-drawer-close").getAttribute("aria-label"))
      .toBe("Fermer");
    await close();
  }, 30_000);

  it("names social links without an icon", async () => {
    const { page, close } = await site.visit("/docs/");

    expect(
      await page
        .locator('a[href="https://social.example"]')
        .first()
        .getAttribute("aria-label"),
    ).toBe("social.example");
    await close();
  }, 30_000);
});

describe("announcements in two languages", () => {
  it("are dismissed one at a time and both stay dismissed", async () => {
    const { page, close } = await site.visit(START);
    const bar = page.locator(".docs-announcement");
    const dismiss = page.locator(".docs-announcement-close");
    const change = async (language: string, path: string) => {
      await page
        .locator(".docs-navbar-socials .docs-icon-button[role=button]:visible")
        .click();
      await page
        .locator(`.docs-menu-panel a[lang=${language}]:visible`)
        .click();
      await page.waitForURL(`**${path}`);
      await page.waitForTimeout(300);
    };

    await dismiss.click();
    expect(await bar.isVisible()).toBe(false);
    await change("fr", `/fr${START}`);
    expect(await bar.isVisible()).toBe(true);
    await dismiss.click();
    await change("en", START);
    expect(await bar.isVisible()).toBe(false);
    await page.reload();
    expect(await bar.isVisible()).toBe(false);
    await close();
  }, 30_000);
});
