import { defineDocsTheme } from "@krate/plugin";
import type { DocsThemeOptions } from "./types";

export type { DocsThemeOptions, LayoutProps, Logo, NavLink } from "./types";

export function docsTheme(options: DocsThemeOptions = {}) {
  return defineDocsTheme({
    name: "@devs-des1re/docs",
    module: new URL("./layout.tsx", import.meta.url).href,
    options,
    titleSlot: true,
  });
}

export default docsTheme;
