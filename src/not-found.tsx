import { LinkButton } from "@krate/components";
import Shell from "./components/blocks/Shell";
import { fontUrl, prePaint } from "./lib/head";
import type { Site } from "./types";

type NotFoundProps = {
  site: Site;
  title?: string;
  text?: string;
};

export default function NotFound({ site, title, text }: NotFoundProps) {
  const defaultMode = site.defaultTheme || "system";
  const oldVersions = (site.versions?.versions || []).filter(
    (version) => version !== site.versions?.current,
  );
  const font = fontUrl(site.theme?.font);
  const script = prePaint("theme", defaultMode);

  return (
    <>
      <Head>
        <title>{`Page not found | ${site.title}`}</title>
        {font && <link rel="stylesheet" href={font} />}
        <script data-krate-once="docs-prepaint">{script}</script>
      </Head>
      <Shell
        siteTitle={site.title}
        home="/"
        routeBase="/"
        path=""
        options={site.theme || {}}
        links={site.theme?.nav || []}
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
          <h1>{title || "Page not found"}</h1>
          <p>{text || "This page does not exist, or it has moved."}</p>
          <LinkButton href={site.home || "/docs/"} size="lg">
            Back to the docs
          </LinkButton>
        </main>
      </Shell>
    </>
  );
}
