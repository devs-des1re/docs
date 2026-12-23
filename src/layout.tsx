import Breadcrumbs from "./components/blocks/Breadcrumbs";
import HeroBlock from "./components/blocks/HeroBlock";
import PageFooter from "./components/blocks/PageFooter";
import Pagination from "./components/blocks/Pagination";
import Shell from "./components/blocks/Shell";
import Sidebar from "./components/blocks/Sidebar";
import Toc from "./components/blocks/Toc";
import TocMenu from "./components/blocks/TocMenu";
import CopyPage from "./components/ui/CopyPage";
import { fontUrl, prePaint } from "./lib/head";
import type { LayoutProps } from "./types";

export default function Layout(props: LayoutProps) {
  const options = props.options || {};
  const home = props.routeBase || "/docs";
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
        {font && <link rel="stylesheet" href={font} />}
        <script data-krate-once="docs-prepaint">{script}</script>
      </Head>
      <Shell
        siteTitle={props.siteTitle}
        home={home}
        path={`${home}/${props.currentPath}`}
        options={options}
        socials={props.socialLinks || []}
        sidebar={props.sidebarItems}
        storageKey={storageKey}
        defaultMode={defaultMode}
        search={props.search}
        docsUrl={home}
      >
        <div class="docs-body">
          <aside class="docs-side">
            <Sidebar items={props.sidebarItems} />
          </aside>

          <main class="docs-main" id="content">
            <div class="docs-page-head">
              <Breadcrumbs items={props.breadcrumbs} />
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
