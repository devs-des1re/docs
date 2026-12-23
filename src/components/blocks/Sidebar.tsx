import type { DocsSidebarItem } from "@krate/plugin";

function SidebarItem({ item }: { item: DocsSidebarItem }) {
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
            <summary aria-label={`Toggle ${item.title}`}>
              <Icon name="mingcute:right-line" aria-hidden="true" />
            </summary>
          </details>
        )}
      </div>
      {children.length > 0 && (
        <ul class="docs-sidebar-list">
          {children.map((child) => (
            <SidebarItem item={child} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function Sidebar({ items }: { items: DocsSidebarItem[] }) {
  return (
    <nav class="docs-sidebar" aria-label="Documentation">
      <ul class="docs-sidebar-list">
        {items.map((item) => (
          <SidebarItem item={item} />
        ))}
      </ul>
    </nav>
  );
}
