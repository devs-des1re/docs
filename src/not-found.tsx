import { LinkButton } from "@krate/components";
import Shell from "./components/blocks/Shell";
import { fill } from "./lib/fill";
import { fontHost, fontUrl, prePaint } from "./lib/head";
import { translateSite } from "./lib/translate";
import type { Site } from "./types";

type NotFoundProps = {
  site: Site;
  locale?: string;
  title?: string;
  text?: string;
};

export default function NotFound({ site, locale, title, text }: NotFoundProps) {
  const defaultMode = site.defaultTheme || "system";
  const { options, oldVersions, docs } = translateSite(site, locale);
  const font = fontUrl(options.fonts);
  const host = fontHost(options.fonts);
  const script = prePaint("theme", defaultMode, options.announcement);

  return (
    <>
      <Head>
        <title>
          {fill(options.titleTemplate || "{page} | {site}", {
            page: title || options.labels.notFoundTitle,
            site: site.title,
          })}
        </title>
        {host && <link rel="preconnect" href={host} crossOrigin="anonymous" />}
        {font && <link rel="stylesheet" href={font} />}
        {options.css && <style>{options.css}</style>}
        <script data-krate-once="docs-prepaint">{script}</script>
      </Head>
      <Shell
        siteTitle={site.title}
        home={options.translated ? docs : "/"}
        routeBase="/"
        path=""
        options={options}
        oldVersions={oldVersions}
        socials={site.socials || []}
        sidebar={[]}
        storageKey="theme"
        defaultMode={defaultMode}
        docsUrl={site.home || "/docs/"}
      >
        <main class="docs-not-found" id="content">
          <p class="docs-not-found-code" aria-hidden="true">
            404
          </p>
          <h1>{title || options.labels.notFoundTitle}</h1>
          <p>{text || options.labels.notFoundText}</p>
          <LinkButton href={docs} size="lg">
            {options.labels.notFoundLink}
          </LinkButton>
        </main>
      </Shell>
    </>
  );
}
