import type { Site } from "@devs-des1re/docs";

export const site: Site = {
  title: "Playground",
  home: "/docs/",
  socials: [
    { icon: "akar-icons:github-fill", url: "https://github.com/devs-des1re" },
  ],
  versions: {
    current: "v2",
    versions: ["v2", "v1"],
  },
  defaultTheme: "system",
  theme: {
    url: "https://example.com",
    logo: "/logo.png",
    nav: [
      { text: "Guide", link: "/docs/getting-started" },
      { text: "Writing", link: "/docs/guides" },
    ],
    feedback: { repo: "devs-des1re/docs" },
  },
};
