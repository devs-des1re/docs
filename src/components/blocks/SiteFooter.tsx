import { navHref } from "../../lib/docs-links";
import type { Footer, LayoutProps } from "../../types";

type SiteFooterProps = {
  footer: Footer;
  routeBase: string;
  home: string;
  sidebar: LayoutProps["sidebarItems"];
};

export default function SiteFooter(props: SiteFooterProps) {
  const footer = props.footer;
  const columns = footer.columns || [];

  return (
    <footer class="docs-site-footer">
      <div class="docs-site-footer-inner">
        {columns.length > 0 && (
          <div class="docs-site-footer-columns">
            {columns.map((column) => (
              <nav aria-label={column.title}>
                <p class="docs-site-footer-title">{column.title}</p>
                <ul>
                  {column.links.map((item) => (
                    <li>
                      <Link
                        href={navHref(
                          item.link,
                          props.routeBase,
                          props.home,
                          props.sidebar,
                        )}
                      >
                        {item.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        )}
        {footer.text && <p class="docs-site-footer-text">{footer.text}</p>}
      </div>
    </footer>
  );
}
