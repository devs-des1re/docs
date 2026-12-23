import Breadcrumbs from "./components/blocks/Breadcrumbs";
import HeroBlock from "./components/blocks/HeroBlock";
import PageFooter from "./components/blocks/PageFooter";
import Pagination from "./components/blocks/Pagination";
import Shell from "./components/blocks/Shell";
import Sidebar from "./components/blocks/Sidebar";
import Toc from "./components/blocks/Toc";
import TocMenu from "./components/blocks/TocMenu";
import VersionBanner from "./components/blocks/VersionBanner";
import CopyPage from "./components/ui/CopyPage";
import {
  currentVersionUrl,
  docsBase,
  hasCurrentVersion,
  isOldVersion,
} from "./lib/docs-links";
import { fontUrl, prePaint } from "./lib/head";
import { absoluteUrl, breadcrumbData } from "./lib/structured-data";
import type { LayoutProps } from "./types";

export default function Layout(props: LayoutProps) {
  const options = props.options || {};
  const routeBase = props.routeBase || "/docs";
  const i18n = props.i18n;
  const old = isOldVersion(i18n);
  const home = docsBase(routeBase, i18n);
  const samePage = hasCurrentVersion(i18n, routeBase, props.currentPath);
  const oldVersions = (i18n?.versions || [])
    .map((item) => item.code || "")
    .filter((code) => code && code !== i18n?.currentVersion);
  const defaultPage = (i18n?.locales || []).find(
    (item) =>
      item.code === i18n?.defaultLocale &&
      !(item as { fallback?: boolean }).fallback,
  );
  const siteUrl = options.url;
  const crumbData =
    siteUrl && props.breadcrumbs.length > 1
      ? breadcrumbData(
          siteUrl,
          props.breadcrumbs,
          routeBase,
          home,
          props.sidebarItems,
        )
      : "";
  const isHero = props.template === "hero";
  const showToc = !isHero && !props.tocHidden && props.tocItems.length > 0;
  const tocLabel = props.tocLabel || "On this page";
  const storageKey = props.colorMode?.storageKey || "theme";
  const defaultMode = props.colorMode?.default || "system";
  const font = fontUrl(options.font);
  const script = prePaint(storageKey, defaultMode);
  const showCopy = !isHero && options.copyPage !== false;

  return (
    <>
      <Head>
        <title>{`${props.pageTitle} | ${props.siteTitle}`}</title>
        {props.description && (
          <meta name="description" content={props.description} />
        )}
        <meta property="og:type" content="article" />
        {samePage && <meta name="robots" content="noindex" />}
        {siteUrl && defaultPage && (
          <link
            rel="alternate"
            hrefLang="x-default"
            href={absoluteUrl(siteUrl, defaultPage.url)}
          />
        )}
        {crumbData && <script type="application/ld+json">{crumbData}</script>}
        {font && <link rel="stylesheet" href={font} />}
        <script data-krate-once="docs-prepaint">{script}</script>
      </Head>
      <Shell
        siteTitle={props.siteTitle}
        home={home}
        path={`${routeBase}/${props.currentPath}`}
        options={options}
        links={options.nav || []}
        routeBase={routeBase}
        i18n={i18n}
        oldVersions={oldVersions}
        socials={props.socialLinks || []}
        sidebar={props.sidebarItems}
        storageKey={storageKey}
        defaultMode={defaultMode}
        search={props.search}
        docsUrl={`${routeBase}/`}
      >
        <div class="docs-body">
          <aside class="docs-side">
            <Sidebar items={props.sidebarItems} />
          </aside>

          <main class="docs-main" id="content">
            {old && (
              <VersionBanner
                version={i18n?.version || ""}
                current={i18n?.currentVersion || ""}
                url={currentVersionUrl(i18n) || `${routeBase}/`}
                samePage={samePage}
              />
            )}
            <div class="docs-page-head">
              <Breadcrumbs
                items={props.breadcrumbs}
                routeBase={routeBase}
                base={home}
                sidebar={props.sidebarItems}
              />
              {showCopy && <CopyPage />}
            </div>
            {isHero && (
              <HeroBlock
                hero={{
                  title: props.hero?.title || props.pageTitle,
                  tagline: props.hero?.tagline || props.description,
                  image: props.hero?.image,
                  actions: props.hero?.actions,
                }}
              />
            )}
            {!isHero && props.titleHTML && (
              <div
                class="docs-title"
                data-pagefind-body
                dangerouslySetInnerHTML={{ __html: props.titleHTML }}
              />
            )}
            {!isHero && props.description && (
              <p class="docs-description">{props.description}</p>
            )}
            {showToc && <TocMenu items={props.tocItems} label={tocLabel} />}
            <div class="docs-content">{props.children}</div>
            <PageFooter
              title={props.pageTitle}
              editUrl={props.editUrl}
              lastUpdated={props.lastUpdated}
              tags={props.tagLinks || []}
              feedback={options.feedback}
            />
            <Pagination
              prevTitle={props.prevTitle}
              prevLink={props.prevLink}
              nextTitle={props.nextTitle}
              nextLink={props.nextLink}
            />
          </main>

          {showToc && <Toc items={props.tocItems} label={tocLabel} />}
        </div>
      </Shell>
    </>
  );
}
