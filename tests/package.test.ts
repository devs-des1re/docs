import { execSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const root = mkdtempSync(join(tmpdir(), "docs-theme-"));
const runner = join(root, "runner");
const project = join(root, "my-docs");
const env = {
  ...process.env,
  KRATE_ICON_CACHE_DIR: resolve("playground/.krate/cache/icons"),
};
const run = (command: string, cwd: string) =>
  execSync(command, { cwd, env, encoding: "utf8" });

describe("packed package", () => {
  beforeAll(() => {
    run(`npm pack --pack-destination "${root}"`, ".");
    const file = readdirSync(root).find((name) => name.endsWith(".tgz"))!;
    const install = `npm install "${join(root, file)}" --no-audit --no-fund`;

    mkdirSync(runner);
    writeFileSync(join(runner, "package.json"), '{ "private": true }');
    run(install, runner);
    run("npx docs init ../my-docs", runner);
    run(install, project);
  }, 300_000);

  afterAll(() => rmSync(root, { recursive: true, force: true }));

  it("starts a project that type checks and builds", () => {
    run("npm run typecheck", project);
    run("npm run build", project);

    expect(existsSync(join(project, "dist/docs/index.html"))).toBe(true);
    expect(existsSync(join(project, "dist/llms.txt"))).toBe(true);
    expect(existsSync(join(project, "dist/logo.png"))).toBe(true);
    for (const page of ["index.html", "docs/index.html"]) {
      const html = readFileSync(join(project, "dist", page), "utf8");

      expect(html).toMatch(/<link[^>]*rel="?icon"?[^>]*logo\.png/);
      expect(html).toMatch(/<img[^>]*logo\.png/);
    }
  }, 120_000);

  it("still does after ejecting a part", () => {
    run("npx docs eject Navbar", project);
    run("npm run typecheck", project);
    run("npm run build", project);
  }, 120_000);
});
