import type {
  Colors,
  DocsThemeOptions,
  Labels,
  LocaleOptions,
  ResolvedOptions,
  Site,
  SiteOptions,
} from "../types";

export const defaultLabels: Labels = {
  skip: "Skip to content",
  mainNav: "Primary",
  docsNav: "Documentation",
  breadcrumbNav: "Breadcrumb",
  pageNav: "Pagination",
  toggleSection: "Toggle {section}",
  menu: "Menu",
  close: "Close",
  search: "Search",
  lightMode: "Switch to light mode",
  darkMode: "Switch to dark mode",
  version: "Version",
  language: "Language",
  oldVersion: "You are reading the docs for {version}, an older version.",
  oldVersionPage: "Read this page in {version}",
  oldVersionDocs: "Go to the {version} docs",
  onThisPage: "On this page",
  copyPage: "Copy page",
  copied: "Copied",
  copyFailed: "Copy failed",
  lastUpdated: "Last updated",
  months: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  editPage: "Edit this page",
  feedback: "Was this page helpful?",
  feedbackYes: "Yes, this page was helpful",
  feedbackNo: "No, this page was not helpful",
  previous: "Previous",
  next: "Next",
  announcement: "Announcement",
  dismiss: "Dismiss",
  notFoundTitle: "Page not found",
  notFoundText: "This page does not exist, or it has moved.",
  notFoundLink: "Back to the docs",
};

const WIDTHS = {
  page: "--docs-width",
  content: "--docs-content-width",
  navbar: "--docs-navbar-width",
  sidebar: "--docs-sidebar-width",
  toc: "--docs-toc-width",
};

type Declarations = Record<string, string | number | undefined>;

function kebab(name: string) {
  return name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
}

function prefixed(prefix: string, values: object = {}): Declarations {
  return Object.fromEntries(
    Object.entries(values).map(([name, value]) => [
      `--${prefix}-${kebab(name)}`,
      value,
    ]),
  );
}

function colors(values: Colors = {}): Declarations {
  const hover = values.accent
    ? `color-mix(in srgb, ${values.accent} 85%, var(--color-bg))`
    : undefined;

  return prefixed("color", { accentHover: hover, ...values });
}

function rule(selector: string, declarations: Declarations) {
  const body = Object.entries(declarations)
    .filter(([, value]) => value !== undefined)
    .map(([name, value]) => `${name}:${String(value).replace(/</g, "\\3c ")}`)
    .join(";");

  return body ? `${selector}{${body}}` : "";
}

export function themeCss(options: DocsThemeOptions) {
  const light = options.spotlight || {};
  const lightColor =
    typeof light.color === "string"
      ? { light: light.color, dark: light.color }
      : light.color || {};
  const widths = Object.entries(options.widths || {}).map(([name, value]) => [
    WIDTHS[name as keyof typeof WIDTHS],
    value,
  ]);

  return [
    rule("html:root", {
      "--font-sans": options.fonts?.sans,
      "--font-mono": options.fonts?.mono,
      "--light-strength": light.strength,
      "--light-size": light.size,
      "--light-mask": light.grain === false ? "none" : undefined,
      ...prefixed("radius", options.radius),
      ...Object.fromEntries(widths),
    }),
    rule("html:root:root", { ...options.tokens }),
    rule('html:root:not([data-theme="light"])', {
      "--color-light": lightColor.dark,
      ...colors(options.colors?.dark),
    }),
    rule('html:root[data-theme="light"]', {
      "--color-light": lightColor.light,
      ...colors(options.colors?.light),
    }),
  ].join("");
}

function merge(base: LocaleOptions, extra: LocaleOptions = {}) {
  return {
    ...base,
    ...extra,
    labels: { ...defaultLabels, ...base.labels, ...extra.labels },
  };
}

export function resolveOptions(options: DocsThemeOptions): ResolvedOptions {
  const { locales, ...base } = options;
  const css = themeCss(options);

  return {
    ...merge(base),
    css,
    locales: Object.fromEntries(
      Object.entries(locales || {}).map(([code, locale]) => [
        code,
        { ...merge(base, locale), css },
      ]),
    ),
  };
}

export function defineSite(site: SiteOptions): Site {
  return {
    ...site,
    theme: resolveOptions({ url: site.url, ...site.theme }),
  };
}
