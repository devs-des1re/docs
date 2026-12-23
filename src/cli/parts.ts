import { globSync, readFileSync } from "node:fs";
import { basename, dirname, join, posix } from "node:path";
import { fileURLToPath } from "node:url";

export const PACKAGE = "@devs-des1re/docs";
export const PACKAGE_ROOT = fileURLToPath(new URL("../../", import.meta.url));

const SOURCE = join(PACKAGE_ROOT, "src");
const IMPORT = /((?:from|import)\s+)"([^"]+)"/g;
const STYLES = "styles/globals.css";

export type Parts = Map<string, string>;

function slashes(path: string) {
  return path.replaceAll("\\", "/");
}

export function moduleId(path: string) {
  return path.replace(/\.tsx?$/, "");
}

export function readParts(): Parts {
  const files = [
    ...globSync("*.tsx", { cwd: SOURCE }),
    ...globSync("components/**/*.tsx", { cwd: SOURCE }),
    STYLES,
  ].map(slashes);

  return new Map(
    files.map((file) => [file, readFileSync(join(SOURCE, file), "utf8")]),
  );
}

export function partName(file: string) {
  return file === STYLES ? "styles" : basename(moduleId(file));
}

export function findPart(parts: Parts, name: string) {
  return [...parts.keys()].find(
    (file) => partName(file).toLowerCase() === name.toLowerCase(),
  );
}

function resolveImport(from: string, specifier: string) {
  if (specifier.startsWith(".")) {
    return posix.normalize(posix.join(dirname(from), specifier));
  }
  if (specifier === `${PACKAGE}/globals.css`) return STYLES;
  if (specifier.startsWith(`${PACKAGE}/`)) {
    return specifier.slice(PACKAGE.length + 1);
  }
  return undefined;
}

export function importsOf(file: string, code: string) {
  return [...code.matchAll(IMPORT)]
    .map(([, , specifier]) => resolveImport(file, specifier))
    .filter((id) => id !== undefined);
}

export function withParents(parts: Parts, file: string) {
  const found = new Set([file]);

  for (const child of found) {
    for (const [parent, code] of parts) {
      if (importsOf(parent, code).includes(moduleId(child))) found.add(parent);
    }
  }

  return [...found];
}

export function relink(file: string, code: string, ejected: Set<string>) {
  return code.replace(IMPORT, (match, keyword: string, specifier: string) => {
    const id = resolveImport(file, specifier);
    if (id === undefined) return match;

    if (ejected.has(id)) {
      const path = posix.relative(dirname(file), id);
      return `${keyword}"${path.startsWith(".") ? path : `./${path}`}"`;
    }

    const exported = id === STYLES ? "globals.css" : id;
    return `${keyword}"${PACKAGE}/${exported}"`;
  });
}
