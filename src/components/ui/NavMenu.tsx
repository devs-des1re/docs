import { Popover } from "@krate/components";
import { navHref } from "../../lib/docs-links";
import type { LayoutProps, NavLink } from "../../types";

type NavMenuProps = {
  item: NavLink;
  active: string;
  routeBase: string;
  home: string;
  sidebar: LayoutProps["sidebarItems"];
};

export default function NavMenu(props: NavMenuProps) {
  const items = props.item.items || [];
  const current = items.some((entry) => entry.link === props.active);

  return (
    <Popover class="docs-menu docs-nav-menu" label={props.item.text}>
      <Popover.Trigger
        class={
          current ? "docs-menu-trigger docs-menu-current" : "docs-menu-trigger"
        }
        value="menu"
      >
        {props.item.icon && <Icon name={props.item.icon} aria-hidden="true" />}
        <span>{props.item.text}</span>
        <Icon name="mingcute:down-line" aria-hidden="true" />
      </Popover.Trigger>
      <Popover.Content class="docs-menu-panel" value="menu">
        <ul class="docs-menu-list">
          {items.map((entry) => (
            <li>
              <Link
                class="docs-menu-link"
                href={navHref(
                  entry.link,
                  props.routeBase,
                  props.home,
                  props.sidebar,
                )}
                data-active={entry.link === props.active ? "true" : undefined}
              >
                <span class="docs-menu-text">
                  {entry.icon && <Icon name={entry.icon} aria-hidden="true" />}
                  <span>{entry.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Popover.Content>
    </Popover>
  );
}
