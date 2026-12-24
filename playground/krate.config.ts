import { defineConfig, docs } from "@krate/core";
import { docsLlms, docsTheme } from "@devs-des1re/docs";
import { site } from "./src/site";

export default defineConfig({
  entry: "src/pages/index.tsx",
  site: {
    url: site.url,
    name: site.title,
    description: site.description,
  },
  markdown: {
    gfm: true,
    headingAnchors: true,
    admonitions: true,
    codeHighlight: true,
  },
  i18n: {
    defaultLocale: "en",
    locales: ["en", "fr"],
  },
  versions: site.versions,
  plugins: [
    docsLlms(),
    docs({
      contentDir: "src/content/docs",
      title: site.title,
      defaultTheme: site.defaultTheme,
      links: site.socials,
      editLink: {
        pattern:
          "https://github.com/devs-des1re/docs/edit/main/playground/:path",
      },
      theme: docsTheme(site.theme),
    }),
  ],
});
