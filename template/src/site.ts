import { defineSite } from "@devs-des1re/docs/site";

export const site = defineSite({
  title: "My docs",
  url: "https://example.com",
  description: "Guides and reference.",
  home: "/docs/",
  socials: [],
  defaultTheme: "system",
  theme: {
    nav: [{ text: "Docs", link: "/docs" }],
  },
});
