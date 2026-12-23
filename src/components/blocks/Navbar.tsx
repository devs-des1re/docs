import { Sheet } from "@krate/components";
import { activeLink } from "../../lib/active-link";
import type { ColorMode } from "../../lib/color-mode";
import { navHref } from "../../lib/docs-links";
import type { LayoutProps, Logo, NavLink } from "../../types";
import Search from "../ui/Search";
import SocialLinks from "../ui/SocialLinks";
import ThemeToggle from "../ui/ThemeToggle";
import Sidebar from "./Sidebar";
import { DrawerSwitchers, Switchers } from "./Switchers";

type NavbarProps = {
  siteTitle: string;
  home: string;
  path: string;
  links: NavLink[];
  routeBase: string;
  i18n?: LayoutProps["i18n"];
  oldVersions: string[];
  logo?: Logo;
  socials: LayoutProps["socialLinks"];
  sidebar: LayoutProps["sidebarItems"];
  storageKey: string;
  defaultMode: ColorMode;
  showSearch: boolean;
  search?: LayoutProps["search"];
  docsUrl: string;
};

export default function Navbar(props: NavbarProps) {
  const active = activeLink(props.links, props.path);
  const logo =
    typeof props.logo === "string"
      ? { light: props.logo, dark: props.logo }
      : props.logo;

  return (
    <Sheet class="docs-drawer" label="Navigation">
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

        <nav class="docs-navbar-links" aria-label="Primary">
          {props.links.map((item) => (
            <Link
              class="docs-navbar-link"
              href={navHref(
                item.link,
                props.routeBase,
                props.home,
                props.sidebar,
              )}
              data-active={item.link === active ? "true" : undefined}
            >
              {item.text}
            </Link>
          ))}
        </nav>

        <div class="docs-navbar-actions">
          {props.showSearch && (
            <Search
              search={props.search}
              docsUrl={props.docsUrl}
              oldVersions={props.oldVersions}
            />
          )}
          <div class="docs-navbar-socials">
            <Switchers i18n={props.i18n} />
            <SocialLinks links={props.socials} />
          </div>
          <ThemeToggle
            storageKey={props.storageKey}
            defaultMode={props.defaultMode}
          />
          <Sheet.Trigger class="docs-icon-button docs-menu-button">
            <Icon name="mingcute:menu-fill" aria-hidden="true" />
            <span class="docs-hidden">Menu</span>
          </Sheet.Trigger>
        </div>
      </header>

      <Sheet.Content class="docs-drawer-panel" side="right">
        <div class="docs-drawer-head">
          <Sheet.Title class="docs-drawer-title">Menu</Sheet.Title>
          <Sheet.Close class="docs-icon-button docs-drawer-close">
            <Icon name="mingcute:close-fill" aria-hidden="true" />
          </Sheet.Close>
        </div>
        {props.links.length > 0 && (
          <nav class="docs-drawer-links" aria-label="Primary">
            {props.links.map((item) => (
              <Link
                class="docs-sidebar-link"
                href={navHref(
                  item.link,
                  props.routeBase,
                  props.home,
                  props.sidebar,
                )}
                data-active={item.link === active ? "true" : undefined}
              >
                {item.text}
              </Link>
            ))}
          </nav>
        )}
        {props.sidebar.length > 0 && <Sidebar items={props.sidebar} />}
        <DrawerSwitchers i18n={props.i18n} />
        <div class="docs-drawer-socials">
          <SocialLinks links={props.socials} />
        </div>
      </Sheet.Content>
    </Sheet>
  );
}
