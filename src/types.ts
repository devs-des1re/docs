import type { DocsHero, DocsLayoutProps } from "@krate/plugin";
import type { ColorMode } from "./lib/color-mode";

export type NavLink = {
  text: string;
  link: string;
};

export type Logo = string | { light: string; dark: string };

export type Feedback = {
  repo: string;
  label?: string;
  discussions?: boolean;
};

export type DocsThemeOptions = {
  nav?: NavLink[];
  logo?: Logo;
  font?: string | false;
  search?: false;
  copyPage?: boolean;
  feedback?: Feedback;
};

export type LayoutProps = DocsLayoutProps<DocsThemeOptions>;

export type SocialLink = LayoutProps["socialLinks"][number];

export type Site = {
  title: string;
  home?: string;
  socials?: SocialLink[];
  defaultTheme?: ColorMode;
  theme?: DocsThemeOptions;
};

export type Hero = DocsHero;

export type Feature = {
  title: string;
  text: string;
  icon?: string;
  link?: string;
};
