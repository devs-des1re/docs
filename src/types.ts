import type { DocsLayoutProps } from "@krate/plugin";

export type NavLink = {
  text: string;
  link: string;
};

export type DocsThemeOptions = {
  nav?: NavLink[];
};

export type LayoutProps = DocsLayoutProps<DocsThemeOptions>;
