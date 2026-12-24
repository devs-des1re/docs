import {
  existsSync,
  globSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { logger } from "../lib/logger.js";
import { PACKAGE, PACKAGE_ROOT } from "./parts.js";

const TEMPLATE = join(PACKAGE_ROOT, "template");
const TITLE = '"My docs"';

type Manifest = {
  name?: string;
  version?: string;
  private?: boolean;
  type?: string;
  scripts?: Record<string, string>;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
};

const SCRIPTS = {
  dev: "krate dev",
  build: "krate build",
  serve: "krate serve",
  typecheck: "krate typecheck",
};

function readManifest(path: string): Manifest {
  return JSON.parse(readFileSync(path, "utf8"));
}

function titleFrom(name: string) {
  const words = name.replace(/[^a-zA-Z0-9]+/g, " ").trim();

  return words ? words[0].toUpperCase() + words.slice(1) : "Docs";
}

function manifestFor(root: string): Manifest {
  const path = join(root, "package.json");
  const theme = readManifest(join(PACKAGE_ROOT, "package.json"));
  const current: Manifest = existsSync(path)
    ? readManifest(path)
    : {
        name:
          basename(root)
            .toLowerCase()
            .replace(/[^a-z0-9-]+/g, "-")
            .replace(/^-+|-+$/g, "") || "docs",
        version: "0.1.0",
        private: true,
        type: "module",
      };

  return {
    ...current,
    scripts: { ...SCRIPTS, ...current.scripts },
    dependencies: {
      [PACKAGE]: `^${theme.version}`,
      ...theme.peerDependencies,
      ...current.dependencies,
    },
    devDependencies: {
      "@types/node": theme.devDependencies?.["@types/node"] || "*",
      typescript: theme.devDependencies?.typescript || "*",
      ...current.devDependencies,
    },
  };
}

export function init(directory = ".") {
  const root = resolve(directory);
  mkdirSync(root, { recursive: true });

  const files = globSync("**/*", { cwd: TEMPLATE }).filter((path) =>
    statSync(join(TEMPLATE, path)).isFile(),
  );

  for (const file of files) {
    const target = file === "gitignore" ? ".gitignore" : file;
    const path = join(root, target);
    const label = target.replaceAll("\\", "/");

    if (existsSync(path)) {
      logger.warn(`Kept your ${label}`);
      continue;
    }

    const content = readFileSync(join(TEMPLATE, file));
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(
      path,
      content.includes(TITLE)
        ? content
            .toString("utf8")
            .replaceAll(TITLE, JSON.stringify(titleFrom(basename(root))))
        : content,
    );
    logger.info(`Added ${label}`);
  }

  writeFileSync(
    join(root, "package.json"),
    `${JSON.stringify(manifestFor(root), null, 2)}\n`,
  );
  logger.info("Updated package.json");
  logger.info("Next: run npm install, then npm run dev");
}
