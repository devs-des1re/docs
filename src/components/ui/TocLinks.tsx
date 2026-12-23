import type { LayoutProps } from "../../types";

type TocLinksProps = {
  items: LayoutProps["tocItems"];
  levels: [number, number];
};

export default function TocLinks({ items, levels }: TocLinksProps) {
  return (
    <ul class="docs-toc-list">
      {items
        .filter((item) => item.depth >= levels[0] && item.depth <= levels[1])
        .map((item) => (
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
