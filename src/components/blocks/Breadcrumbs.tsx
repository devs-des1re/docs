import type { LayoutProps } from "../../types";

type BreadcrumbsProps = {
  items: LayoutProps["breadcrumbs"];
};

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  if (items.length < 2) return null;

  return (
    <nav class="docs-breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item) => (
          <li>
            {item.isLast || !item.url ? (
              <span aria-current={item.isLast ? "page" : undefined}>
                {item.label}
              </span>
            ) : (
              <Link href={item.url}>{item.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
