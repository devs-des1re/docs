import { crumbHref } from "./docs-links";
import type { LayoutProps } from "../types";

function serialize(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function absoluteUrl(site: string, path: string) {
  return site.replace(/\/+$/, "") + path;
}

export function breadcrumbData(
  site: string,
  items: LayoutProps["breadcrumbs"],
  routeBase: string,
  base: string,
  sidebar: LayoutProps["sidebarItems"],
) {
  return serialize({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => {
      const url = crumbHref(item.url, routeBase, base, sidebar);

      return {
        "@type": "ListItem",
        position: index + 1,
        name: item.label,
        item: url ? absoluteUrl(site, url) : undefined,
      };
    }),
  });
}

export function websiteData(site: string, name: string, description?: string) {
  return serialize({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name,
    description,
    url: absoluteUrl(site, "/"),
  });
}
