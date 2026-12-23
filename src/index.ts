import { defineDocsTheme } from "@krate/plugin";
import { resolveOptions } from "./lib/options";
import type { DocsThemeOptions, ResolvedOptions } from "./types";

export type * from "./types";

export { docsLlms, type LlmsOptions } from "./llms";

export type ThemeSettings = { layout?: string };

export function docsTheme(
  options: DocsThemeOptions | ResolvedOptions = {},
  settings: ThemeSettings = {},
) {
  return defineDocsTheme({
    name: "@devs-des1re/docs",
    ...(settings.layout
      ? { layout: settings.layout }
      : { module: new URL("./layout.tsx", import.meta.url).href }),
    options: resolveOptions(options),
    titleSlot: true,
  });
}

export default docsTheme;
