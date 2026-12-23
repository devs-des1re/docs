import type { LayoutProps } from "../../types";
import TocLinks from "../ui/TocLinks";
import TocTracker from "../ui/TocTracker";

type TocProps = {
  items: LayoutProps["tocItems"];
  label: string;
};

export default function Toc({ items, label }: TocProps) {
  return (
    <aside class="docs-toc">
      <nav aria-label={label}>
        <p class="docs-toc-label">{label}</p>
        <TocLinks items={items} />
      </nav>
      <TocTracker />
    </aside>
  );
}
