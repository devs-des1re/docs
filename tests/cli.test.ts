import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { useLayout } from "../src/cli/config";
import { eject } from "../src/cli/eject";
import { init } from "../src/cli/init";
import { moduleId, partName, readParts, withParents } from "../src/cli/parts";
import { createFixture } from "./fixture";

vi.mock("../src/lib/logger", () => ({
  logger: { info: vi.fn(), warn: vi.fn(), error: vi.fn() },
}));

const LAYOUT = "./src/theme/layout.tsx";
const parts = readParts();

describe("useLayout", () => {
  it("adds the layout to the theme call", () => {
    expect(useLayout("docsTheme()", LAYOUT)).toBe(
      `docsTheme({}, { layout: "${LAYOUT}" })`,
    );
    expect(useLayout("docsTheme(site.theme)", LAYOUT)).toBe(
      `docsTheme(site.theme, { layout: "${LAYOUT}" })`,
    );
    expect(useLayout('docsTheme({ a: ")", b: [1, 2] },)', LAYOUT)).toBe(
      `docsTheme({ a: ")", b: [1, 2] }, { layout: "${LAYOUT}" })`,
    );
  });

  it("changes nothing when it is already there", () => {
    const code = `docsTheme({}, { layout: "${LAYOUT}" })`;

    expect(useLayout(code, LAYOUT)).toBe(code);
  });

  it("gives up on calls it cannot edit", () => {
    expect(useLayout("docsTheme(a, b)", LAYOUT)).toBeUndefined();
    expect(useLayout("other()", LAYOUT)).toBeUndefined();
  });
});

describe("parts", () => {
  it("have unique names", () => {
    const names = [...parts.keys()].map((file) => partName(file).toLowerCase());

    expect(new Set(names).size).toBe(names.length);
  });

  it("all lead to a page", () => {
    for (const file of parts.keys()) {
      expect(
        withParents(parts, file).some((path) =>
          ["layout", "home", "not-found"].includes(moduleId(path)),
        ),
        file,
      ).toBe(true);
    }
  });
});

describe("eject", () => {
  it("refuses a part that does not exist", () => {
    const site = createFixture("eject-missing");

    expect(eject(site.root, "nothing")).toBe(false);
    expect(site.exists("src/theme")).toBe(false);
  });

  it("copies the part and what renders it, and links the rest", () => {
    const site = createFixture("eject-one");
    eject(site.root, "pagination");
    const layout = site.read(LAYOUT);

    expect(site.exists("src/theme/components/blocks/Pagination.tsx")).toBe(
      true,
    );
    expect(site.exists("src/theme/components/blocks/Shell.tsx")).toBe(false);
    expect(layout).toContain('"./components/blocks/Pagination"');
    expect(layout).toContain('"@devs-des1re/docs/components/blocks/Shell"');
    expect(site.read("krate.config.ts")).toContain(LAYOUT);
  });

  it("keeps edits and relinks when more is ejected", () => {
    const site = createFixture("eject-two");
    eject(site.root, "Pagination");
    const path = "src/theme/components/blocks/Pagination.tsx";
    site.write(path, `${site.read(path)}\nexport const edited = true;\n`);
    eject(site.root, "Navbar");

    expect(site.read(path)).toContain("edited");
    expect(site.read(LAYOUT)).toContain('"./components/blocks/Shell"');
    expect(site.read("src/pages/index.tsx")).toContain('"../theme/home"');
    expect(site.read("src/pages/404.tsx")).toContain('"../theme/not-found"');
  });
});

describe("every part can be replaced", () => {
  const site = createFixture("eject-all");
  const pages: Record<string, string> = {};

  beforeAll(() => {
    for (const file of parts.keys()) eject(site.root, partName(file));

    for (const file of parts.keys()) {
      const path = `src/theme/${file}`;
      const code = site.read(path);

      if (file.endsWith(".css")) {
        site.write(path, `${code}\n.ejected-styles { color: inherit; }\n`);
        continue;
      }

      const marker = `data-ejected="${partName(file)}"`;
      if (partName(file) === "Search") {
        site.write(path, code.replace("{props.label}", `'${marker}'`));
        continue;
      }

      const tag = /<(?:[a-z]\w*|Link)(?=[\s>])/g;
      const isPage = !file.startsWith("components/");
      tag.lastIndex = isPage
        ? code.indexOf("<main")
        : code.search(/ {2}return (\(\s*)?<(?![\s\S]*\n {2}return )/);
      const match = tag.exec(code)!;
      const at = match.index + match[0].length;
      site.write(path, `${code.slice(0, at)} ${marker}${code.slice(at)}`);
    }
    site.build();
    pages.docs = [
      site.page("docs/guides/writing"),
      site.page("docs/guides/components"),
      site.page("docs/overview"),
      site.page("docs/v1/guides/writing"),
    ].join("");
    pages.home = site.page("");
    pages.lost = site.read("dist/404.html");
  }, 180_000);

  const all = () => Object.values(pages).join("");

  it.each(
    [...parts.keys()].filter((file) => file.endsWith(".tsx")).map(partName),
  )("%s", (name) => {
    expect(all()).toMatch(
      new RegExp(`data-ejected=("|&quot;|&#34;)?${name}[" />&]`),
    );
  });
});

describe("init", () => {
  const root = join(".fixtures", "init", "my-tool");
  const read = (path: string) => readFileSync(join(root, path), "utf8");

  beforeAll(() => {
    rmSync(root, { recursive: true, force: true });
    init(root);
  });

  it("creates a named project", () => {
    const manifest = JSON.parse(read("package.json"));

    expect(manifest.name).toBe("my-tool");
    expect(manifest.scripts.dev).toBe("krate dev");
    expect(Object.keys(manifest.dependencies)).toEqual([
      "@devs-des1re/docs",
      "@krate/components",
      "@krate/core",
      "@krate/runtime",
    ]);
    expect(read("src/site.ts")).toContain('title: "My tool"');
    expect(existsSync(join(root, ".gitignore"))).toBe(true);
  });

  it("adds the default logo unchanged", () => {
    const logo = readFileSync(join(root, "public/logo.png"));

    expect(logo.equals(readFileSync("template/public/logo.png"))).toBe(true);
    expect(read("src/site.ts")).toContain('logo: "/logo.png"');
    expect(read("krate.config.ts")).toContain('icon: "/logo.png"');
  });

  it("never overwrites files or versions", () => {
    writeFileSync(join(root, "src/site.ts"), "mine");
    writeFileSync(
      join(root, "package.json"),
      JSON.stringify({
        name: "kept",
        dependencies: { "@krate/core": "1.0.0" },
      }),
    );
    init(root);
    const manifest = JSON.parse(read("package.json"));

    expect(read("src/site.ts")).toBe("mine");
    expect(manifest.name).toBe("kept");
    expect(manifest.dependencies["@krate/core"]).toBe("1.0.0");
    expect(manifest.dependencies["@devs-des1re/docs"]).toBeDefined();
  });
});

describe("useLayout with comments", () => {
  it("skips calls inside comments", () => {
    expect(
      useLayout(
        "// docsTheme(x)\ndocs({ theme: docsTheme(site.theme) })",
        LAYOUT,
      ),
    ).toBe(
      `// docsTheme(x)\ndocs({ theme: docsTheme(site.theme, { layout: "${LAYOUT}" }) })`,
    );
  });

  it("reads past comments inside the call", () => {
    expect(
      useLayout("docsTheme(\n  { a: 1 }, // don't, (change)\n)", LAYOUT),
    ).toBe(
      `docsTheme(\n  { a: 1 }, { layout: "${LAYOUT}" } // don't, (change)\n)`,
    );
  });
});

describe("eject in an edited project", () => {
  it("leaves imports of your own files alone", () => {
    const site = createFixture("eject-own");
    const path = "src/theme/components/blocks/Pagination.tsx";
    const own =
      'import Mine from "./Mine";\nimport { a } from "../../../helpers";\nimport { b } from "../../lib/options";\n';
    eject(site.root, "Pagination");
    site.write("src/theme/lib/options.ts", "export const b = 1;\n");
    site.write(path, own + site.read(path));
    eject(site.root, "Toc");

    expect(site.read(path).startsWith(own)).toBe(true);
  });

  it("updates pages and parts that use single quotes", () => {
    const site = createFixture("eject-quotes");
    const single = (path: string) =>
      site.write(path, site.read(path).replaceAll('"', "'"));
    single("src/pages/index.tsx");
    eject(site.root, "Pagination");
    single(LAYOUT);
    eject(site.root, "Navbar");

    expect(site.exists("src/theme/home.tsx")).toBe(true);
    expect(site.read("src/pages/index.tsx")).toContain("'../theme/home'");
    expect(site.read(LAYOUT)).toContain("'./components/blocks/Shell'");
  });
});
