import Breadcrumbs from "./components/blocks/Breadcrumbs";
import Navbar from "./components/blocks/Navbar";
import Pagination from "./components/blocks/Pagination";
import Sidebar from "./components/blocks/Sidebar";
import Toc from "./components/blocks/Toc";
import TocMenu from "./components/blocks/TocMenu";
import type { LayoutProps } from "./types";
import "./styles/globals.css";

const SATOSHI =
  "https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap";

export default function Layout(props: LayoutProps) {
  const options = props.options || {};
  const home = props.routeBase || "/docs";
  const font = options.font === undefined ? SATOSHI : options.font;
  const showToc = !props.tocHidden && props.tocItems.length > 0;
  const tocLabel = props.tocLabel || "On this page";

  return (
    <div class="docs-shell">
      <Head>
        <title>{`${props.pageTitle} | ${props.siteTitle}`}</title>
        {props.description && (
          <meta name="description" content={props.description} />
        )}
        {font && <link rel="stylesheet" href={font} />}
      </Head>

      <a class="docs-skip" href="#content">
        Skip to content
      </a>

      <Navbar
        siteTitle={props.siteTitle}
        home={home}
        path={`${home}/${props.currentPath}`}
        links={options.nav || []}
        logo={options.logo}
        socials={props.socialLinks || []}
        sidebar={props.sidebarItems}
        storageKey={props.colorMode?.storageKey || "theme"}
        defaultMode={props.colorMode?.default || "system"}
      />

      <div class="docs-body">
        <aside class="docs-side">
          <Sidebar items={props.sidebarItems} />
        </aside>

        <main class="docs-main" id="content">
          <Breadcrumbs items={props.breadcrumbs} />
          {props.titleHTML && (
            <div
              class="docs-title"
              dangerouslySetInnerHTML={{ __html: props.titleHTML }}
            />
          )}
          {props.description && (
            <p class="docs-description">{props.description}</p>
          )}
          {showToc && <TocMenu items={props.tocItems} label={tocLabel} />}
          <div class="docs-content">{props.children}</div>
          <Pagination
            prevTitle={props.prevTitle}
            prevLink={props.prevLink}
            nextTitle={props.nextTitle}
            nextLink={props.nextLink}
          />
        </main>

        {showToc && <Toc items={props.tocItems} label={tocLabel} />}
      </div>

      <div class="docs-light" aria-hidden="true" />
    </div>
  );
}
