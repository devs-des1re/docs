import type { LayoutProps } from "../../types";

export default function TocLinks({
  items,
}: {
  items: LayoutProps["tocItems"];
}) {
  return (
    <ul class="docs-toc-list">
      {items.map((item) => (
        <li data-depth={item.depth}>
          <a class="docs-toc-link" href={`#${item.id}`}>
            {item.html ? (
              <span dangerouslySetInnerHTML={{ __html: item.html }} />
            ) : (
              item.title
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
