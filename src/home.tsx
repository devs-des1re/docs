import Features from "./components/blocks/Features";
import HeroBlock from "./components/blocks/HeroBlock";
import Shell from "./components/blocks/Shell";
import { fontUrl, prePaint } from "./lib/head";
import type { Feature, Hero, Site } from "./types";

type HomeProps = {
  site: Site;
  hero: Hero;
  features?: Feature[];
  children?: unknown;
};

export default function Home({ site, hero, features, children }: HomeProps) {
  const defaultMode = site.defaultTheme || "system";
  const font = fontUrl(site.theme?.font);
  const script = prePaint("theme", defaultMode);

  return (
    <>
      <Head>
        <title>{site.title}</title>
        {hero.tagline && <meta name="description" content={hero.tagline} />}
        {font && <link rel="stylesheet" href={font} />}
        <script data-krate-once="docs-prepaint">{script}</script>
      </Head>
      <Shell
        siteTitle={site.title}
        home="/"
        path="/"
        options={site.theme || {}}
        socials={site.socials || []}
        sidebar={[]}
        storageKey="theme"
        defaultMode={defaultMode}
        docsUrl={site.home || "/docs/"}
      >
        <main class="docs-landing" id="content">
          <HeroBlock hero={hero} />
          {features && features.length > 0 && <Features items={features} />}
          {children}
        </main>
      </Shell>
    </>
  );
}
