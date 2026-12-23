import type { DocsLayoutProps } from "@krate/plugin";

export type NavLink = {
  text: string;
  link: string;
};

export type Logo = string | { light: string; dark: string };

export type DocsThemeOptions = {
  nav?: NavLink[];
  logo?: Logo;
  font?: string | false;
};

export type LayoutProps = DocsLayoutProps<DocsThemeOptions>;
