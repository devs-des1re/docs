import { execFileSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join, resolve } from "node:path";

const SKIPPED = ["dist", ".krate", "node_modules", "tsconfig.json"];

export function createFixture(name: string) {
  const root = join(".fixtures", name);

  rmSync(root, { recursive: true, force: true });
  cpSync("playground", root, {
    recursive: true,
    filter: (path) => !SKIPPED.includes(basename(path)),
  });

  return {
    root,
    read: (path: string) => readFileSync(join(root, path), "utf8"),
    exists: (path: string) => existsSync(join(root, path)),
    write(path: string, content: string) {
      mkdirSync(dirname(join(root, path)), { recursive: true });
      writeFileSync(join(root, path), content);
    },
    build: () =>
      execFileSync(
        process.execPath,
        ["node_modules/@krate/core/bin/krate.js", "build", root],
        {
          encoding: "utf8",
          env: {
            ...process.env,
            KRATE_ICON_CACHE_DIR: resolve("playground/.krate/cache/icons"),
          },
        },
      ),
    page: (path: string) =>
      readFileSync(join(root, "dist", path, "index.html"), "utf8"),
  };
}
