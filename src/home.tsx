import Features from "./components/blocks/Features";
import HeroBlock from "./components/blocks/HeroBlock";
import Shell from "./components/blocks/Shell";
import { fontUrl, prePaint } from "./lib/head";
import { websiteData } from "./lib/structured-data";
import type { Feature, Hero, Site } from "./types";

type HomeProps = {
  site: Site;
  hero: Hero;
  features?: Feature[];
  children?: unknown;
};

export default function Home({ site, hero, features, children }: HomeProps) {
  const defaultMode = site.defaultTheme || "system";
  const oldVersions = (site.versions?.versions || []).filter(
    (version) => version !== site.versions?.current,
  );
  const font = fontUrl(site.theme?.font);
  const siteUrl = site.theme?.url;
  const siteData = siteUrl
    ? websiteData(siteUrl, site.title, hero.tagline)
    : "";
  const script = prePaint("theme", defaultMode);

  return (
    <>
      <Head>
        <title>{site.title}</title>
        {hero.tagline && <meta name="description" content={hero.tagline} />}
        {siteData && <script type="application/ld+json">{siteData}</script>}
        {font && <link rel="stylesheet" href={font} />}
        <script data-krate-once="docs-prepaint">{script}</script>
      </Head>
      <Shell
        siteTitle={site.title}
        home="/"
        routeBase="/"
        path="/"
        options={site.theme || {}}
        links={site.theme?.nav || []}
        oldVersions={oldVersions}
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
