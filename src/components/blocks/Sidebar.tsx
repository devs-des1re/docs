import type { DocsSidebarItem } from "@krate/plugin";

function SidebarItem({ item }: { item: DocsSidebarItem }) {
  const url = item.url || item.indexURL;
  const children = item.children || [];

  return (
    <li>
      {url ? (
        <Link
          class="docs-sidebar-link"
          href={url}
          aria-current={item.active ? "page" : undefined}
        >
          {item.title}
        </Link>
      ) : (
        <span class="docs-sidebar-heading">{item.title}</span>
      )}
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
