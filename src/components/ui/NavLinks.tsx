import { navHref } from "../../lib/docs-links";
import type { LayoutProps, NavLink } from "../../types";
import NavMenu from "./NavMenu";

export type NavLinksProps = {
  links: NavLink[];
  active: string;
  routeBase: string;
  home: string;
  sidebar: LayoutProps["sidebarItems"];
};

export default function NavLinks(props: NavLinksProps) {
  return (
    <>
      {props.links.map((item) =>
        item.items ? (
          <NavMenu
            item={item}
            active={props.active}
            routeBase={props.routeBase}
            home={props.home}
            sidebar={props.sidebar}
          />
        ) : (
          <Link
            class="docs-navbar-link"
            href={navHref(
              item.link || "/",
              props.routeBase,
              props.home,
              props.sidebar,
            )}
            data-active={item.link === props.active ? "true" : undefined}
          >
            {item.icon && <Icon name={item.icon} aria-hidden="true" />}
            <span>{item.text}</span>
          </Link>
        ),
      )}
    </>
  );
}
