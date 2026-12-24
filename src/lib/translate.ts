import type {
  Feature,
  Hero,
  LocaleOptions,
  ResolvedOptions,
  Site,
} from "../types";
import { trimPath } from "./docs-links";

const DOCS = "/docs";

export function translateLink(
  link: string,
  locale: string,
  translated: LocaleOptions["translated"],
  oldVersions: string[] = [],
) {
  const path = trimPath(link);
  if (!translated || (path !== DOCS && !path.startsWith(`${DOCS}/`))) {
    return link;
  }

  const exists =
    translated === true
      ? !oldVersions.includes(path.split("/")[2])
      : translated.some((page) => trimPath(page) === path);
  return exists ? `/${locale}${link}` : link;
}

export function translateSite(site: Site, locale = "") {
  const options: ResolvedOptions = site.theme.locales?.[locale] || site.theme;
  const oldVersions = (site.versions?.versions || []).filter(
    (version) => version !== site.versions?.current,
  );
  const translate = (link: string) =>
    translateLink(link, locale, options.translated, oldVersions);
  const move = <T extends { link?: string }>(item: T): T =>
    item.link ? { ...item, link: translate(item.link) } : item;

  return {
    oldVersions,
    options: {
      ...options,
      nav: options.nav?.map((item) => ({
        ...move(item),
        items: item.items?.map(move),
      })),
      cta: options.cta && move(options.cta),
      announcement: options.announcement && move(options.announcement),
      footer: options.footer && {
        ...options.footer,
        columns: options.footer.columns?.map((column) => ({
          ...column,
          links: column.links.map(move),
        })),
      },
    },
    home: options.translated ? `/${locale}/` : "/",
    docs: translate(site.home || `${DOCS}/`),
    hero: (hero: Hero): Hero => ({
      ...hero,
      actions: hero.actions?.map(move),
    }),
    features: (features?: Feature[]) => features?.map(move),
  };
}
