import type { DocsSidebarItem } from "@krate/plugin";
import type { LayoutProps } from "../types";

type I18n = LayoutProps["i18n"];

export function trimPath(path: string) {
  return path.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
}

export function isOldVersion(i18n: I18n) {
  return Boolean(
    i18n?.version &&
    i18n.currentVersion &&
    i18n.version !== i18n.currentVersion,
  );
}

export function docsBase(routeBase: string, i18n: I18n) {
  if (isOldVersion(i18n)) return `${routeBase}/${i18n?.version}`;
  if (i18n?.locale && i18n.locale !== i18n.defaultLocale) {
    return `/${i18n.locale}${routeBase}`;
  }
  return routeBase;
}

export function sidebarPaths(items: DocsSidebarItem[]): string[] {
  return items.flatMap((item) => [
    ...[item.url, item.indexURL].filter(Boolean).map((url) => trimPath(url!)),
    ...sidebarPaths(item.children || []),
  ]);
}

export function rebase(
  link: string,
  routeBase: string,
  base: string,
  paths: string[],
) {
  const path = trimPath(link);
  if (path !== routeBase && !path.startsWith(`${routeBase}/`)) return "";

  const target = base + path.slice(routeBase.length);
  return paths.includes(target) ? base + link.slice(routeBase.length) : "";
}

export function navHref(
  link: string,
  routeBase: string,
  base: string,
  sidebar: DocsSidebarItem[],
) {
  if (base === routeBase) return link;
  return rebase(link, routeBase, base, sidebarPaths(sidebar)) || link;
}
export function crumbHref(
  url: string,
  routeBase: string,
  base: string,
  sidebar: DocsSidebarItem[],
) {
  if (!base.startsWith(`${routeBase}/`)) return url;
  return rebase(url, routeBase, base, sidebarPaths(sidebar));
}
export function currentVersionUrl(i18n: I18n) {
  return (
    i18n?.versions?.find((item) => item.code === i18n.currentVersion)?.url || ""
  );
}

export function hasCurrentVersion(
  i18n: I18n,
  routeBase: string,
  currentPath: string,
) {
  const page = trimPath(`${routeBase}/${currentPath}`);
  return isOldVersion(i18n) && trimPath(currentVersionUrl(i18n)) === page;
}
