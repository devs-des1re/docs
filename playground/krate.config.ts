import { defineConfig, docs } from "@krate/core";
import { docsTheme } from "@devs-des1re/docs";

export default defineConfig({
  entry: "src/pages/index.tsx",
  site: {
    url: "https://example.com",
    name: "Playground",
    description: "A test site for the docs theme.",
  },
  markdown: {
    gfm: true,
    headingAnchors: true,
    admonitions: true,
    codeHighlight: true,
  },
  plugins: [
    docs({
      contentDir: "src/content/docs",
      title: "Playground",
      defaultTheme: "system",
      links: [
        {
          icon: "akar-icons:github-fill",
          url: "https://github.com/devs-des1re",
        },
      ],
      theme: docsTheme({
        logo: "/logo.png",
        nav: [
          { text: "Guide", link: "/docs/getting-started" },
          { text: "Writing", link: "/docs/guides" },
        ],
      }),
    }),
  ],
});
