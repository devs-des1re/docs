import { LinkButton, Sheet } from "@krate/components";
import { activeLink } from "../../lib/active-link";
import { navHref } from "../../lib/docs-links";
import type { ColorMode } from "../../lib/color-mode";
import type { Labels, LayoutProps, Logo, NavLink, TextLink } from "../../types";
import NavLinks from "../ui/NavLinks";
import Search from "../ui/Search";
import SocialLinks from "../ui/SocialLinks";
import ThemeToggle from "../ui/ThemeToggle";
import DrawerLinks from "./DrawerLinks";
import Sidebar from "./Sidebar";
import { DrawerSwitchers, Switchers } from "./Switchers";

type NavbarProps = {
  siteTitle: string;
  home: string;
  path: string;
  links: NavLink[];
  cta?: TextLink;
  labels: Labels;
  routeBase: string;
  i18n?: LayoutProps["i18n"];
  oldVersions: string[];
  logo?: Logo;
  socials: LayoutProps["socialLinks"];
  sidebar: LayoutProps["sidebarItems"];
  showSidebar: boolean;
  storageKey: string;
  defaultMode: ColorMode;
  showSearch: boolean;
  search?: LayoutProps["search"];
  docsUrl: string;
};

export default function Navbar(props: NavbarProps) {
  const active = activeLink(props.links, props.path);
  const ctaHref = props.cta
    ? navHref(props.cta.link, props.routeBase, props.home, props.sidebar)
    : "";
  const logo =
    typeof props.logo === "string"
      ? { light: props.logo, dark: props.logo }
      : props.logo;

  return (
    <Sheet class="docs-drawer" label={props.labels.menu}>
      <header class="docs-navbar">
        <Link class="docs-navbar-title" href={props.home}>
          {logo && (
            <img
              class="docs-logo docs-logo-light"
              src={logo.light}
              alt=""
              width="32"
              height="32"
            />
          )}
          {logo && (
            <img
              class="docs-logo docs-logo-dark"
              src={logo.dark}
              alt=""
              width="32"
              height="32"
            />
          )}
          <span>{props.siteTitle}</span>
        </Link>

        <nav class="docs-navbar-links" aria-label={props.labels.mainNav}>
          <NavLinks
            links={props.links}
            active={active}
            routeBase={props.routeBase}
            home={props.home}
            sidebar={props.sidebar}
          />
        </nav>

        <div class="docs-navbar-actions">
          {props.showSearch && (
            <Search
              label={props.labels.search}
              search={props.search}
              docsUrl={props.docsUrl}
              oldVersions={props.oldVersions}
            />
          )}
          <div class="docs-navbar-socials">
            <Switchers i18n={props.i18n} labels={props.labels} />
            <SocialLinks links={props.socials} />
          </div>
          <ThemeToggle
            storageKey={props.storageKey}
            defaultMode={props.defaultMode}
            lightLabel={props.labels.lightMode}
            darkLabel={props.labels.darkMode}
          />
          {props.cta && (
            <LinkButton class="docs-cta" href={ctaHref} size="sm">
              {props.cta.text}
            </LinkButton>
          )}
          <Sheet.Trigger class="docs-icon-button docs-menu-button">
            <Icon name="mingcute:menu-fill" aria-hidden="true" />
            <span class="docs-hidden">{props.labels.menu}</span>
          </Sheet.Trigger>
        </div>
      </header>

      <Sheet.Content class="docs-drawer-panel" side="right">
        <div class="docs-drawer-head">
          <Sheet.Title class="docs-drawer-title">
            {props.labels.menu}
          </Sheet.Title>
          <Sheet.Close class="docs-icon-button docs-drawer-close">
            <Icon name="mingcute:close-fill" aria-hidden="true" />
            <span class="docs-hidden">{props.labels.close}</span>
          </Sheet.Close>
        </div>
        {props.links.length > 0 && (
          <nav class="docs-drawer-links" aria-label={props.labels.mainNav}>
            <DrawerLinks
              links={props.links}
              active={active}
              routeBase={props.routeBase}
              home={props.home}
              sidebar={props.sidebar}
            />
          </nav>
        )}
        {props.showSidebar && props.sidebar.length > 0 && (
          <Sidebar items={props.sidebar} labels={props.labels} />
        )}
        <DrawerSwitchers i18n={props.i18n} labels={props.labels} />
        {props.cta && (
          <LinkButton class="docs-drawer-cta" href={ctaHref}>
            {props.cta.text}
          </LinkButton>
        )}
        <div class="docs-drawer-socials">
          <SocialLinks links={props.socials} />
        </div>
      </Sheet.Content>
    </Sheet>
  );
}
