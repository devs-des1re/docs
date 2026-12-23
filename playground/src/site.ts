import { defineSite } from "@devs-des1re/docs/site";

export const site = defineSite({
  title: "Playground",
  url: "https://example.com",
  description: "A test site for the docs theme.",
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
    logo: "/logo.png",
    nav: [
      { text: "Guide", link: "/docs/getting-started" },
      {
        text: "Writing",
        items: [
          {
            text: "Markdown",
            link: "/docs/guides/writing",
            icon: "mingcute:edit-2-line",
          },
          {
            text: "Components",
            link: "/docs/guides/components",
            icon: "mingcute:grid-line",
          },
        ],
      },
    ],
    cta: { text: "Get started", link: "/docs/getting-started" },
    announcement: {
      text: "Version 2 is out.",
      link: "/docs/getting-started",
      linkText: "See what is new",
      dismissible: true,
    },
    footer: {
      text: "Released under the MIT License.",
      columns: [
        {
          title: "Docs",
          links: [
            { text: "Getting started", link: "/docs/getting-started" },
            { text: "Writing", link: "/docs/guides/writing" },
          ],
        },
        {
          title: "Project",
          links: [
            { text: "GitHub", link: "https://github.com/devs-des1re/docs" },
            { text: "Krate", link: "https://krate.js.org" },
          ],
        },
      ],
    },
    feedback: { repo: "devs-des1re/docs" },
    locales: {
      fr: {
        nav: [{ text: "Guide", link: "/docs/getting-started" }],
        cta: { text: "Commencer", link: "/docs/getting-started" },
        announcement: { text: "La version 2 est disponible." },
        footer: { text: "Publi\u00e9 sous licence MIT." },
        labels: {
          search: "Rechercher",
          onThisPage: "Sur cette page",
          copyPage: "Copier la page",
          lastUpdated: "Mis \u00e0 jour le",
          editPage: "Modifier cette page",
          feedback: "Cette page est-elle utile ?",
          next: "Suivant",
          previous: "Pr\u00e9c\u00e9dent",
          months: [
            "janvier",
            "f\u00e9vrier",
            "mars",
            "avril",
            "mai",
            "juin",
            "juillet",
            "ao\u00fbt",
            "septembre",
            "octobre",
            "novembre",
            "d\u00e9cembre",
          ],
        },
      },
    },
  },
});
