import type { LayoutProps } from "../../types";
import TocLinks from "../ui/TocLinks";

type TocMenuProps = {
  items: LayoutProps["tocItems"];
  label: string;
};

export default function TocMenu({ items, label }: TocMenuProps) {
  return (
    <details class="docs-toc-menu">
      <summary>
        <span>{label}</span>
        <Icon name="mingcute:right-line" aria-hidden="true" />
      </summary>
      <TocLinks items={items} />
    </details>
  );
}
