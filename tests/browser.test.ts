import { readFileSync } from "node:fs";
import type { AxeResults } from "axe-core";
import type { Page } from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { openSite } from "./browser";

const PAGES = [
  "/",
  "/docs/",
  "/docs/getting-started/",
  "/docs/guides/writing/",
  "/docs/guides/components/",
  "/docs/overview/",
  "/docs/v1/guides/writing/",
  "/docs/tags/markdown/",
  "/fr/docs/",
  "/missing",
];
const WRITING = "/docs/guides/writing/";
const PHONE = { viewport: { width: 390, height: 844 } };
const KRATE_SEARCH = /krate-docs-search-(trigger|close)/;
const axe = readFileSync("node_modules/axe-core/axe.min.js", "utf8");

let site: Awaited<ReturnType<typeof openSite>>;

beforeAll(async () => {
  site = await openSite("playground/dist");
}, 60_000);
afterAll(() => site.close());

async function audit(page: Page) {
  await page.evaluate(axe);
  const results = await page.evaluate(() =>
    (window as unknown as { axe: { run(): Promise<AxeResults> } }).axe.run(),
  );

  return results.violations
    .filter(({ id }) => id !== "aria-allowed-role")
    .flatMap(({ id, nodes }) =>
      nodes.map((node) => `${id}: ${node.target.join(" ")}`),
    )
    .filter(
      (problem) =>
        !(
          problem.startsWith("label-content-name-mismatch") &&
          KRATE_SEARCH.test(problem)
        ),
    );
}

const theme = (page: Page) =>
  page.evaluate(() => document.documentElement.dataset.theme);

const openMenus = (page: Page) =>
  page.locator(".docs-menu-panel").filter({ visible: true }).count();

const focusIn = (page: Page, selector: string) =>
  page.evaluate(
    (target) => !!document.activeElement?.closest(target),
    selector,
  );

describe("accessibility", () => {
  for (const colorScheme of ["dark", "light"] as const) {
    for (const width of [1440, 390]) {
      it(`passes on every page in ${colorScheme} at ${width}px`, async () => {
        const { page, errors, close } = await site.visit("/", {
          colorScheme,
          viewport: { width, height: 900 },
        });

        for (const path of PAGES) {
          await page.goto(path, { waitUntil: "networkidle" });
          expect(await audit(page), path).toEqual([]);
        }
        expect(errors).toEqual([]);
        await close();
      }, 120_000);
    }

    it(`passes with menus and search open in ${colorScheme}`, async () => {
      const desktop = await site.visit(WRITING, { colorScheme });
      await desktop.page
        .locator(".docs-nav-menu [role=button]:visible")
        .click();
      expect(await audit(desktop.page)).toEqual([]);
      await desktop.page.keyboard.press("Escape");
      await desktop.page.keyboard.press("Control+k");
      await desktop.page.keyboard.type("install");
      await desktop.page.locator(".krate-docs-search-item").first().waitFor();
      expect(await audit(desktop.page)).toEqual([]);
      await desktop.close();

      const phone = await site.visit(WRITING, { colorScheme, ...PHONE });
      await phone.page.locator(".docs-menu-button:visible").click();
      expect(await audit(phone.page)).toEqual([]);
      await phone.close();
    }, 60_000);
  }
});

describe("layout", () => {
  it.each([320, 390, 820, 980, 1440])(
    "fits every page at %ipx",
    async (width) => {
      const { page, close } = await site.visit("/", {
        viewport: { width, height: 800 },
      });

      for (const path of PAGES) {
        await page.goto(path);
        const extra = await page.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        );
        expect(extra, path).toBeLessThanOrEqual(0);
      }
      await close();
    },
    60_000,
  );
});

describe("colour mode", () => {
  it("follows the system until the visitor chooses", async () => {
    const { page, close } = await site.visit(WRITING, { colorScheme: "light" });

    expect(await theme(page)).toBe("light");
    await page.locator(".docs-theme-toggle").click();
    await expect.poll(() => theme(page)).toBe("dark");
    await page.reload();
    expect(await theme(page)).toBe("dark");
    await close();
  }, 30_000);

  it("survives moving between pages", async () => {
    const { page, close } = await site.visit(WRITING, { colorScheme: "dark" });

    await page.locator(".docs-theme-toggle").click();
    await expect.poll(() => theme(page)).toBe("light");
    await page.locator(".docs-side a", { hasText: "Getting started" }).click();
    await page.waitForURL("**/docs/getting-started/");
    await page.waitForTimeout(300);
    expect(await theme(page)).toBe("light");
    await close();
  }, 30_000);
});

describe("keyboard", () => {
  it("starts with a link that skips the navbar", async () => {
    const { page, close } = await site.visit(WRITING);

    await page.keyboard.press("Tab");
    expect(await focusIn(page, ".docs-skip")).toBe(true);
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    expect(await focusIn(page, "#content")).toBe(true);
    await close();
  }, 30_000);

  it("opens a dropdown and returns focus after Escape", async () => {
    const { page, close } = await site.visit(WRITING);

    await page.locator(".docs-nav-menu [role=button]:visible").focus();
    await page.keyboard.press("Enter");
    await expect.poll(() => openMenus(page)).toBe(1);
    await page.keyboard.press("Escape");
    await expect.poll(() => openMenus(page)).toBe(0);
    expect(await focusIn(page, ".docs-nav-menu")).toBe(true);
    await close();
  }, 30_000);

  it("keeps focus inside the mobile menu", async () => {
    const { page, close } = await site.visit(WRITING, PHONE);

    await page.locator(".docs-menu-button:visible").focus();
    await page.keyboard.press("Enter");
    await expect.poll(() => focusIn(page, ".docs-drawer-panel")).toBe(true);
    for (let press = 0; press < 30; press++) {
      await page.keyboard.press("Tab");
      expect(await focusIn(page, ".docs-drawer-panel")).toBe(true);
    }
    await page.keyboard.press("Escape");
    await expect.poll(() => focusIn(page, ".docs-menu-button")).toBe(true);
    await close();
  }, 30_000);

  it("reaches code that scrolls sideways", async () => {
    const { page, close } = await site.visit(WRITING, PHONE);

    expect(await page.locator("pre[tabindex='0']").count()).toBeGreaterThan(0);
    await close();
  }, 30_000);

  it("does not outline the whole page after a page change", async () => {
    const { page, close } = await site.visit(WRITING);

    await page.locator(".docs-side a", { hasText: "Getting started" }).focus();
    await page.keyboard.press("Enter");
    await page.waitForURL("**/docs/getting-started/");
    await expect.poll(() => focusIn(page, ".docs-side")).toBe(false);
    expect(
      await page.evaluate(
        () => getComputedStyle(document.activeElement!).outlineStyle,
      ),
    ).toBe("none");
    await close();
  }, 30_000);
});

describe("menus", () => {
  it("shows one at a time and closes on an outside click", async () => {
    const { page, close } = await site.visit(WRITING);

    await page.locator(".docs-nav-menu [role=button]:visible").click();
    await page
      .locator(".docs-navbar-socials .docs-menu-trigger:visible")
      .click();
    await expect.poll(() => openMenus(page)).toBe(1);
    await page.mouse.click(720, 700);
    await expect.poll(() => openMenus(page)).toBe(0);
    await close();
  }, 30_000);
});

describe("contents list", () => {
  it("marks the section being read and those in view", async () => {
    const { page, close } = await site.visit(WRITING);
    const current = page.locator(".docs-toc [aria-current]");
    const offset = () =>
      page
        .locator(".docs-toc-thumb")
        .evaluate((thumb: SVGPathElement) => thumb.style.strokeDashoffset);

    await expect.poll(offset).toBe("0");
    expect(await current.textContent()).toBe("Frontmatter");
    await page.locator("#tables").evaluate((heading) => {
      window.scrollTo(0, heading.getBoundingClientRect().top - 100);
    });
    await expect.poll(() => current.textContent()).toBe("Tables");
    await expect.poll(offset).not.toBe("0");
    expect(
      await page.locator(".docs-toc [data-visible]").count(),
    ).toBeGreaterThan(0);
    await close();
  }, 30_000);
});

describe("sidebar sections", () => {
  it("folds and unfolds the pages inside", async () => {
    const { page, close } = await site.visit(WRITING);
    const row = page.locator(".docs-side .docs-sidebar-row", {
      has: page.locator("summary"),
    });
    const child = page.locator(".docs-side .docs-sidebar-body a").first();

    expect(await child.isVisible()).toBe(true);
    await row.locator("summary").click();
    await expect.poll(() => child.isVisible()).toBe(false);

    await row.locator("a").evaluate((link) => {
      const heading = document.createElement("span");
      heading.className = "docs-sidebar-heading";
      heading.textContent = link.textContent;
      link.replaceWith(heading);
    });
    await row.click({ position: { x: 20, y: 15 } });
    await expect.poll(() => child.isVisible()).toBe(true);
    await close();
  }, 30_000);
});

describe("mobile dropdowns", () => {
  it("folds versions and languages until asked", async () => {
    const { page, close } = await site.visit(WRITING, PHONE);
    const version = page.locator(".docs-drawer-switchers a", { hasText: "v1" });

    await page.locator(".docs-menu-button:visible").click();
    expect(await version.isVisible()).toBe(false);
    await page.locator(".docs-drawer-switchers summary").first().click();
    await expect.poll(() => version.isVisible()).toBe(true);
    await close();
  }, 30_000);

  it("opens the contents menu", async () => {
    const { page, close } = await site.visit(WRITING, PHONE);
    const link = page.locator(".docs-toc-menu a").first();

    expect(await link.isVisible()).toBe(false);
    await page.locator(".docs-toc-menu summary").click();
    await expect.poll(() => link.isVisible()).toBe(true);
    await close();
  }, 30_000);
});

describe("announcement", () => {
  it("stays hidden once dismissed", async () => {
    const { page, close } = await site.visit(WRITING);
    const bar = page.locator(".docs-announcement");

    await page.locator(".docs-announcement-close").click();
    expect(await bar.isVisible()).toBe(false);
    await page.locator(".docs-side a", { hasText: "Getting started" }).click();
    await page.waitForURL("**/docs/getting-started/");
    await page.waitForTimeout(300);
    expect(await bar.isVisible()).toBe(false);
    await page.reload();
    expect(await bar.isVisible()).toBe(false);
    await close();
  }, 30_000);
});

describe("announcement that cannot be dismissed", () => {
  it("shows after another one was dismissed", async () => {
    const { page, close } = await site.visit("/docs/getting-started/");

    await page.locator(".docs-announcement-close").click();
    await page
      .locator(".docs-navbar-socials .docs-icon-button[role=button]:visible")
      .click();
    await page.locator(".docs-menu-panel a[lang=fr]:visible").click();
    await page.waitForURL("**/fr/docs/getting-started/");
    await expect
      .poll(() => page.locator(".docs-announcement").isVisible())
      .toBe(true);
    await close();
  }, 30_000);
});

describe("search", () => {
  it.each([
    ["/docs/", /^\/docs\/(?!v1)/],
    ["/docs/v1/", /^\/docs\/v1\//],
    ["/fr/docs/", /^\/fr\/docs\//],
  ])(
    "from %s stays in its version and language",
    async (path, expected) => {
      const { page, close } = await site.visit(path);

      await page.keyboard.press("Control+k");
      await page.keyboard.type("install");
      const items = page.locator(".krate-docs-search-item");
      await items.first().waitFor();
      await page.waitForTimeout(500);
      const links = await items.evaluateAll((elements) =>
        elements.map((element) => element.getAttribute("href")),
      );

      expect(links.length).toBeGreaterThan(0);
      for (const link of links) expect(link).toMatch(expected);
      await close();
    },
    30_000,
  );
});

describe("reduced motion", () => {
  it("runs no animations", async () => {
    const { page, close } = await site.visit(WRITING, {
      ...PHONE,
      reducedMotion: "reduce",
    });
    const running = () => page.evaluate(() => document.getAnimations().length);

    await page.locator(".docs-menu-button:visible").click();
    expect(await running()).toBe(0);
    await page.keyboard.press("Escape");
    await page.keyboard.press("Control+k");
    expect(await running()).toBe(0);
    await close();
  }, 30_000);
});
