import type { LayoutProps } from "../../types";
import TocLinks from "../ui/TocLinks";
import TocTracker from "../ui/TocTracker";

type TocProps = {
  items: LayoutProps["tocItems"];
  label: string;
  levels: [number, number];
};

export default function Toc({ items, label, levels }: TocProps) {
  return (
    <aside class="docs-toc">
      <nav aria-label={label}>
        <p class="docs-toc-label">{label}</p>
        <div class="docs-toc-track">
          <TocLinks items={items} levels={levels} />
          <TocTracker />
        </div>
      </nav>
    </aside>
  );
}
