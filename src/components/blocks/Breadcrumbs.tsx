import { crumbHref } from "../../lib/docs-links";
import type { LayoutProps } from "../../types";

type BreadcrumbsProps = {
  items: LayoutProps["breadcrumbs"];
  routeBase: string;
  base: string;
  sidebar: LayoutProps["sidebarItems"];
  label: string;
};

export default function Breadcrumbs(props: BreadcrumbsProps) {
  const href = (url: string) =>
    crumbHref(url, props.routeBase, props.base, props.sidebar);

  if (props.items.length < 2) return null;

  return (
    <nav class="docs-breadcrumbs" aria-label={props.label}>
      <ol>
        {props.items.map((item) => (
          <li>
            {item.isLast || !href(item.url) ? (
              <span aria-current={item.isLast ? "page" : undefined}>
                {item.label}
              </span>
            ) : (
              <Link href={href(item.url)}>{item.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
