import type { DocsHero, DocsLayoutProps } from "@krate/plugin";
import type { ColorMode } from "./lib/color-mode";

export type NavLink = {
  text: string;
  link?: string;
  icon?: string;
  items?: { text: string; link: string; icon?: string }[];
};

export type TextLink = { text: string; link: string };

export type Logo = string | { light: string; dark: string };

export type Feedback = {
  repo: string;
  discussions?: boolean;
};

export type Colors = {
  bg?: string;
  surface?: string;
  card?: string;
  text?: string;
  textSoft?: string;
  muted?: string;
  faint?: string;
  line?: string;
  lineSoft?: string;
  accent?: string;
  accentHover?: string;
  accentText?: string;
  success?: string;
  warning?: string;
  danger?: string;
  note?: string;
};

export type Fonts = {
  url?: string | false;
  sans?: string;
  mono?: string;
};

export type Radius = {
  sm?: string;
  md?: string;
  lg?: string;
  pill?: string;
};

export type Widths = {
  page?: string;
  content?: string;
  navbar?: string;
  sidebar?: string;
  toc?: string;
};

export type Spotlight = {
  color?: string | { light?: string; dark?: string };
  strength?: number;
  size?: number;
  grain?: boolean;
};

export type Footer = {
  text?: string;
  columns?: { title: string; links: TextLink[] }[];
};

export type Announcement = {
  text: string;
  link?: string;
  linkText?: string;
  dismissible?: boolean;
};

export type Labels = {
  skip: string;
  mainNav: string;
  docsNav: string;
  breadcrumbNav: string;
  pageNav: string;
  toggleSection: string;
  menu: string;
  close: string;
  search: string;
  lightMode: string;
  darkMode: string;
  version: string;
  language: string;
  oldVersion: string;
  oldVersionPage: string;
  oldVersionDocs: string;
  onThisPage: string;
  copyPage: string;
  copied: string;
  copyFailed: string;
  lastUpdated: string;
  months: string[];
  editPage: string;
  feedback: string;
  feedbackYes: string;
  feedbackNo: string;
  previous: string;
  next: string;
  announcement: string;
  dismiss: string;
  notFoundTitle: string;
  notFoundText: string;
  notFoundLink: string;
};

export type LocaleOptions = {
  nav?: NavLink[];
  cta?: TextLink;
  footer?: Footer;
  announcement?: Announcement;
  labels?: Partial<Labels>;
  translated?: true | string[];
};

export type DocsThemeOptions = LocaleOptions & {
  url?: string;
  titleTemplate?: string;
  logo?: Logo;
  colors?: { light?: Colors; dark?: Colors };
  fonts?: Fonts;
  radius?: Radius;
  widths?: Widths;
  spotlight?: false | Spotlight;
  tokens?: Record<string, string>;
  search?: false;
  sidebar?: boolean;
  toc?: false | { levels?: [number, number] };
  tags?: boolean;
  copyPage?: boolean;
  feedback?: Feedback;
  locales?: Record<string, LocaleOptions>;
};

export type ResolvedOptions = Omit<DocsThemeOptions, "labels" | "locales"> & {
  labels: Labels;
  css: string;
  locales?: Record<string, ResolvedOptions>;
};

export type LayoutProps = DocsLayoutProps<ResolvedOptions>;

export type SocialLink = LayoutProps["socialLinks"][number];

export type MenuItem = {
  code?: string;
  label: string;
  url: string;
};

export type Versions = {
  current: string;
  versions: string[];
};

export type SiteOptions = {
  title: string;
  url?: string;
  description?: string;
  versions?: Versions;
  home?: string;
  socials?: SocialLink[];
  defaultTheme?: ColorMode;
  theme?: DocsThemeOptions;
};

export type Site = Omit<SiteOptions, "theme"> & { theme: ResolvedOptions };

export type Hero = DocsHero;

export type Feature = {
  title: string;
  text: string;
  icon?: string;
  link?: string;
};
