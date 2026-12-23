import Breadcrumbs from "./components/blocks/Breadcrumbs";
import Navbar from "./components/blocks/Navbar";
import Pagination from "./components/blocks/Pagination";
import Sidebar from "./components/blocks/Sidebar";
import Toc from "./components/blocks/Toc";
import type { LayoutProps } from "./types";
import "./styles/globals.css";

export default function Layout(props: LayoutProps) {
  const showToc = !props.tocHidden && props.tocItems.length > 0;

  return (
    <div class="docs-shell">
      <Head>
        <title>{`${props.pageTitle} | ${props.siteTitle}`}</title>
        {props.description && (
          <meta name="description" content={props.description} />
        )}
      </Head>

      <a class="docs-skip" href="#content">
        Skip to content
      </a>

      <Navbar
        siteTitle={props.siteTitle}
        home={props.routeBase || "/docs"}
        links={props.options?.nav || []}
      />

      <div class="docs-body">
        <Sidebar items={props.sidebarItems} />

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
          <div class="docs-content">{props.children}</div>
          <Pagination
            prevTitle={props.prevTitle}
            prevLink={props.prevLink}
            nextTitle={props.nextTitle}
            nextLink={props.nextLink}
          />
        </main>

        {showToc && (
          <Toc
            items={props.tocItems}
            label={props.tocLabel || "On this page"}
          />
        )}
      </div>
    </div>
  );
}
