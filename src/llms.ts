import { definePlugin, definePluginHooks } from "@krate/plugin";
import fs from "fs";
import path from "path";
import { buildLlms, pageSlugs, parsePage, type LlmsPage } from "./lib/llms";

export type LlmsOptions = {
  contentDir?: string;
  routeBase?: string;
  title?: string;
  description?: string;
  full?: boolean;
};

type Config = {
  plugins?: {
    name?: string;
    options?: { contentDir?: string; title?: string };
  }[];
  site?: { url?: string; name?: string; description?: string };
  i18n?: {
    defaultLocale?: string;
    locales?: string[];
    localeLabels?: Record<string, string>;
  };
  versions?: { current?: string; versions?: string[] };
  trailingSlash?: string;
};

function read(file: string) {
  try {
    const source = fs.readFileSync(file, "utf8");
    return source ? String(source) : "";
  } catch {
    return "";
  }
}

function readPage(root: string, slug: string): LlmsPage[] {
  for (const suffix of [".md", ".mdx", "/index.md", "/index.mdx"]) {
    const file = `${slug}${suffix}`.replace(/^\//, "");
    const source = read(path.join(root, file));
    if (source) return [parsePage(file, source)];
  }
  return [];
}
export const hooks = definePluginHooks<LlmsOptions>({
  AfterBuild(ctx, options, krate) {
    const config = (krate.config || {}) as Config;
    const docs = config.plugins?.find((plugin) => plugin.name === "docs");
    const routeBase = options.routeBase || "/docs";
    const contentDir =
      options.contentDir || docs?.options?.contentDir || "src/content/docs";
    const root = path.join(krate.root, contentDir);
    const slugs = pageSlugs(krate.pages, routeBase, config.i18n?.locales || []);
    const pages = slugs.flatMap((slug) => readPage(root, slug));
    const output = buildLlms(pages, {
      url: config.site?.url || "",
      title:
        options.title || docs?.options?.title || config.site?.name || "Docs",
      description: options.description || config.site?.description,
      routeBase,
      defaultLocale: config.i18n?.defaultLocale,
      locales: config.i18n?.locales || [],
      localeLabels: config.i18n?.localeLabels || {},
      oldVersions: (config.versions?.versions || []).filter(
        (version) => version !== config.versions?.current,
      ),
      trailingSlash: config.trailingSlash !== "never",
    });

    return {
      files: [
        { path: "llms.txt", content: output.index },
        ...(options.full === false
          ? []
          : [{ path: "llms-full.txt", content: output.full }]),
      ],
    };
  },
});

export function docsLlms(options: LlmsOptions = {}) {
  const name = "docs-llms";

  return {
    ...definePlugin({ name, order: 100, module: import.meta.url, options }),
    name,
  };
}

export default docsLlms;
