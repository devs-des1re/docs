import type { DocsSidebarItem } from "@krate/plugin";
import { fill } from "../../lib/fill";
import type { Labels } from "../../types";

type SidebarProps = { items: DocsSidebarItem[]; labels: Labels };

function SidebarItem({
  item,
  toggle,
}: {
  item: DocsSidebarItem;
  toggle: string;
}) {
  const url = item.url || item.indexURL;
  const children = item.children || [];
  const collapsible = children.length > 0 && item.collapsible;

  return (
    <li class={children.length > 0 ? "docs-sidebar-section" : undefined}>
      <div class="docs-sidebar-row">
        {url ? (
          <Link
            class="docs-sidebar-link"
            href={url}
            aria-current={item.active ? "page" : undefined}
          >
            {item.icon && <Icon name={item.icon} aria-hidden="true" />}
            <span>{item.title}</span>
            {item.badge && <span class="docs-badge">{item.badge.text}</span>}
          </Link>
        ) : (
          <span class="docs-sidebar-heading">
            {item.icon && <Icon name={item.icon} aria-hidden="true" />}
            <span>{item.title}</span>
            {item.badge && <span class="docs-badge">{item.badge.text}</span>}
          </span>
        )}
        {collapsible && (
          <details
            class="docs-sidebar-toggle"
            open={item.expanded || item.active}
          >
            <summary aria-label={fill(toggle, { section: item.title || "" })}>
              <Icon name="mingcute:right-line" aria-hidden="true" />
            </summary>
          </details>
        )}
      </div>
      {children.length > 0 && (
        <div class="docs-sidebar-body">
          <ul class="docs-sidebar-list">
            {children.map((child) => (
              <SidebarItem item={child} toggle={toggle} />
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

export default function Sidebar({ items, labels }: SidebarProps) {
  return (
    <nav class="docs-sidebar" aria-label={labels.docsNav}>
      <ul class="docs-sidebar-list">
        {items.map((item) => (
          <SidebarItem item={item} toggle={labels.toggleSection} />
        ))}
      </ul>
    </nav>
  );
}
