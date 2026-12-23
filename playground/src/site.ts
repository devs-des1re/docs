import type { Site } from "@devs-des1re/docs";

export const site: Site = {
  title: "Playground",
  home: "/docs/",
  socials: [
    { icon: "akar-icons:github-fill", url: "https://github.com/devs-des1re" },
  ],
  defaultTheme: "system",
  theme: {
    logo: "/logo.png",
    nav: [
      { text: "Guide", link: "/docs/getting-started" },
      { text: "Writing", link: "/docs/guides" },
    ],
    feedback: { repo: "devs-des1re/docs" },
  },
};
