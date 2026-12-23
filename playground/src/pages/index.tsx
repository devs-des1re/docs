import Home from "@devs-des1re/docs/home";
import { site } from "../site";

export default function HomePage() {
  return (
    <Home
      site={site}
      hero={{
        title: "Docs that match your site",
        tagline: "A Krate theme with a floating navbar and a soft spotlight.",
        image: "/logo.png",
        actions: [
          { text: "Get started", link: "/docs/getting-started" },
          { text: "Writing pages", link: "/docs/guides", variant: "secondary" },
        ],
      }}
      features={[
        {
          icon: "mingcute:search-2-line",
          title: "Search",
          text: "Find any page from the keyboard.",
        },
        {
          icon: "mingcute:moon-line",
          title: "Light and dark",
          text: "Follows the system until a visitor chooses.",
        },
        {
          icon: "mingcute:markdown-line",
          title: "Markdown",
          text: "Callouts, tabs, steps and highlighted code.",
          link: "/docs/guides/writing",
        },
      ]}
    />
  );
}
