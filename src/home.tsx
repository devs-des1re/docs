import Features from "./components/blocks/Features";
import HeroBlock from "./components/blocks/HeroBlock";
import Shell from "./components/blocks/Shell";
import { fontHost, fontUrl, prePaint } from "./lib/head";
import { websiteData } from "./lib/structured-data";
import { translateSite } from "./lib/translate";
import type { Feature, Hero, Site } from "./types";

type HomeProps = {
  site: Site;
  locale?: string;
  hero: Hero;
  features?: Feature[];
  children?: unknown;
};

export default function Home({
  site,
  locale,
  hero,
  features,
  children,
}: HomeProps) {
  const defaultMode = site.defaultTheme || "system";
  const translated = translateSite(site, locale);
  const { options, oldVersions } = translated;
  const cards = translated.features(features);
  const font = fontUrl(options.fonts);
  const host = fontHost(options.fonts);
  const siteUrl = site.theme.url;
  const siteData = siteUrl
    ? websiteData(siteUrl, site.title, hero.tagline)
    : "";
  const script = prePaint("theme", defaultMode, options.announcement);

  return (
    <>
      <Head>
        <title>{site.title}</title>
        {hero.tagline && <meta name="description" content={hero.tagline} />}
        {siteData && <script type="application/ld+json">{siteData}</script>}
        {host && <link rel="preconnect" href={host} crossOrigin="anonymous" />}
        {font && <link rel="stylesheet" href={font} />}
        {options.css && <style>{options.css}</style>}
        <script data-krate-once="docs-prepaint">{script}</script>
      </Head>
      <Shell
        siteTitle={site.title}
        home={translated.home}
        routeBase="/"
        path="/"
        options={options}
        oldVersions={oldVersions}
        socials={site.socials || []}
        sidebar={[]}
        storageKey="theme"
        defaultMode={defaultMode}
        docsUrl={site.home || "/docs/"}
      >
        <main class="docs-landing" id="content">
          <HeroBlock hero={translated.hero(hero)} />
          {cards && cards.length > 0 && <Features items={cards} />}
          {children}
        </main>
      </Shell>
    </>
  );
}
