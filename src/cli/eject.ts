import {
  existsSync,
  globSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative } from "node:path";
import { logger } from "../lib/logger.js";
import { useLayout } from "./config.js";
import {
  findPart,
  moduleId,
  PACKAGE,
  partName,
  readParts,
  relink,
  withParents,
} from "./parts.js";

const TARGET = "src/theme";
const CONFIG = "krate.config.ts";
const PAGES = ["home", "not-found"];

function pageImport(name: string) {
  return new RegExp(`(["'])${PACKAGE}/${name}\\1`);
}

function readPages(root: string) {
  return globSync("src/pages/**/*.tsx", { cwd: root }).map((path) => ({
    path,
    code: readFileSync(join(root, path), "utf8"),
  }));
}

function connectLayout(root: string) {
  const layout = `./${TARGET}/layout.tsx`;
  const path = join(root, CONFIG);
  const code = existsSync(path) ? readFileSync(path, "utf8") : "";
  const updated = useLayout(code, layout);

  if (updated === undefined) {
    logger.warn(
      `Could not update ${CONFIG}. Call docsTheme(options, { layout: "${layout}" }) yourself.`,
    );
  } else if (updated !== code) {
    writeFileSync(path, updated);
    logger.info(`Updated ${CONFIG}`);
  }
}

function connectPages(root: string, ejected: Set<string>) {
  for (const { path, code } of readPages(root)) {
    let updated = code;

    for (const name of PAGES.filter((page) => ejected.has(page))) {
      const link = relative(dirname(path), join(TARGET, name)).replaceAll(
        "\\",
        "/",
      );
      updated = updated.replace(pageImport(name), `$1${link}$1`);
    }

    if (updated !== code) {
      writeFileSync(join(root, path), updated);
      logger.info(`Updated ${path.replaceAll("\\", "/")}`);
    }
  }
}

export function eject(root: string, name = "") {
  const parts = readParts();
  const file = findPart(parts, name);

  if (!file) {
    const names = [...parts.keys()].map(partName).sort();
    if (name) logger.error(`There is no part called "${name}".`);
    logger.info(`Parts you can eject: ${names.join(", ")}`);
    return false;
  }

  const pages = readPages(root);
  const isUsed = (part: string) =>
    part === file ||
    !PAGES.includes(moduleId(part)) ||
    pages.some(({ code }) => pageImport(moduleId(part)).test(code));

  const added: string[] = [];
  for (const part of withParents(parts, file).filter(isUsed)) {
    const path = join(root, TARGET, part);
    if (existsSync(path)) continue;

    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, parts.get(part)!);
    added.push(part);
  }

  const owned = [...parts.keys()].filter((part) =>
    existsSync(join(root, TARGET, part)),
  );
  const ejected = new Set(owned.map(moduleId));
  const local = new Set(
    globSync("**/*.{ts,tsx,css}", { cwd: join(root, TARGET) }).map((path) =>
      moduleId(path.replaceAll("\\", "/")),
    ),
  );

  for (const part of owned.filter((path) => path.endsWith(".tsx"))) {
    const path = join(root, TARGET, part);
    const code = readFileSync(path, "utf8");
    const linked = relink(part, code, ejected, local);
    if (linked !== code) writeFileSync(path, linked);
  }

  for (const part of added) logger.info(`Added ${TARGET}/${part}`);
  if (!added.length) logger.info(`${partName(file)} is already ejected.`);

  if (ejected.has("layout")) connectLayout(root);
  connectPages(root, ejected);
  return true;
}
