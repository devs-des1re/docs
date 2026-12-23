import { navHref } from "../../lib/docs-links";
import type { NavLinksProps } from "../ui/NavLinks";

export default function DrawerLinks(props: NavLinksProps) {
  return (
    <>
      {props.links.map((item) => (
        <>
          {item.items ? (
            <p class="docs-menu-label">{item.text}</p>
          ) : (
            <Link
              class="docs-sidebar-link"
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
          )}
          {(item.items || []).map((entry) => (
            <Link
              class="docs-sidebar-link"
              href={navHref(
                entry.link,
                props.routeBase,
                props.home,
                props.sidebar,
              )}
              data-active={entry.link === props.active ? "true" : undefined}
            >
              {entry.icon && <Icon name={entry.icon} aria-hidden="true" />}
              <span>{entry.text}</span>
            </Link>
          ))}
        </>
      ))}
    </>
  );
}
