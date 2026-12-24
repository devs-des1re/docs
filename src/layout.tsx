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
import ScrollFocus from "./components/ui/ScrollFocus";
import {
  currentVersionUrl,
  docsBase,
  hasCurrentVersion,
  isOldVersion,
} from "./lib/docs-links";
import { fill } from "./lib/fill";
import { fontHost, fontUrl, prePaint } from "./lib/head";
import { absoluteUrl, breadcrumbData } from "./lib/structured-data";
import type { LayoutProps, ResolvedOptions } from "./types";

const DEFAULT_LEVELS: [number, number] = [2, 4];

export default function Layout(props: LayoutProps) {
  const theme = props.options as ResolvedOptions;
  const routeBase = props.routeBase || "/docs";
  const i18n = props.i18n;
  const options = theme.locales?.[i18n?.locale || ""] || theme;
  const labels = options.labels;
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
  const levels = (options.toc && options.toc.levels) || DEFAULT_LEVELS;
  const showToc =
    !isHero &&
    !props.tocHidden &&
    options.toc !== false &&
    props.tocItems.some(
      (item) => item.depth >= levels[0] && item.depth <= levels[1],
    );
  const showSidebar = options.sidebar !== false;
  const pageTitle = fill(options.titleTemplate || "{page} | {site}", {
    page: props.pageTitle,
    site: props.siteTitle,
  });
  const tocLabel = props.tocLabel || labels.onThisPage;
  const storageKey = props.colorMode?.storageKey || "theme";
  const defaultMode = props.colorMode?.default || "system";
  const font = fontUrl(options.fonts);
  const host = fontHost(options.fonts);
  const script = prePaint(storageKey, defaultMode, options.announcement);
  const showCopy = !isHero && options.copyPage !== false;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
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
        {host && <link rel="preconnect" href={host} crossOrigin="anonymous" />}
        {font && <link rel="stylesheet" href={font} />}
        {options.css && <style>{options.css}</style>}
        <script data-krate-once="docs-prepaint">{script}</script>
      </Head>
      <Shell
        siteTitle={props.siteTitle}
        home={home}
        path={`${routeBase}/${props.currentPath}`}
        options={options}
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
        <div class={showSidebar ? "docs-body" : "docs-body docs-body-wide"}>
          {showSidebar && (
            <div class="docs-side">
              <Sidebar items={props.sidebarItems} labels={labels} />
            </div>
          )}

          <main class="docs-main" id="content">
            {old && (
              <VersionBanner
                version={i18n?.version || ""}
                current={i18n?.currentVersion || ""}
                url={currentVersionUrl(i18n) || `${routeBase}/`}
                samePage={samePage}
                labels={labels}
              />
            )}
            <div class="docs-page-head">
              <Breadcrumbs
                items={props.breadcrumbs}
                routeBase={routeBase}
                base={home}
                sidebar={props.sidebarItems}
                label={labels.breadcrumbNav}
              />
              {showCopy && (
                <CopyPage
                  label={labels.copyPage}
                  copied={labels.copied}
                  failed={labels.copyFailed}
                />
              )}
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
            {showToc && (
              <TocMenu
                items={props.tocItems}
                label={tocLabel}
                levels={levels}
              />
            )}
            <div class="docs-content">{props.children}</div>
            <ScrollFocus />
            <PageFooter
              title={props.pageTitle}
              editUrl={props.editUrl}
              lastUpdated={props.lastUpdated}
              tags={options.tags === false ? [] : props.tagLinks || []}
              feedback={options.feedback}
              labels={labels}
            />
            <Pagination
              prevTitle={props.prevTitle}
              prevLink={props.prevLink}
              nextTitle={props.nextTitle}
              nextLink={props.nextLink}
              labels={labels}
            />
          </main>

          {showToc && (
            <Toc items={props.tocItems} label={tocLabel} levels={levels} />
          )}
        </div>
      </Shell>
    </>
  );
}
