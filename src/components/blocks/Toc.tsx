import type { LayoutProps } from "../../types";

type TocProps = {
  items: LayoutProps["tocItems"];
  label: string;
};

export default function Toc({ items, label }: TocProps) {
  return (
    <aside class="docs-toc">
      <nav aria-label={label}>
        <p class="docs-toc-label">{label}</p>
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
      </nav>
    </aside>
  );
}
