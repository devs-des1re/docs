import type { LayoutProps } from "../../types";
import TocLinks from "../ui/TocLinks";

type TocMenuProps = {
  items: LayoutProps["tocItems"];
  label: string;
  levels: [number, number];
};

export default function TocMenu({ items, label, levels }: TocMenuProps) {
  return (
    <details class="docs-toc-menu">
      <summary>
        <span>{label}</span>
        <Icon name="mingcute:right-line" aria-hidden="true" />
      </summary>
      <TocLinks items={items} levels={levels} />
    </details>
  );
}
