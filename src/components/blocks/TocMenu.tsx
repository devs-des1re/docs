import type { LayoutProps } from "../../types";
import Disclosure from "../ui/Disclosure";
import TocLinks from "../ui/TocLinks";

type TocMenuProps = {
  items: LayoutProps["tocItems"];
  label: string;
  levels: [number, number];
};

export default function TocMenu({ items, label, levels }: TocMenuProps) {
  return (
    <div class="docs-toc-menu">
      <Disclosure label={label}>
        <TocLinks items={items} levels={levels} />
      </Disclosure>
    </div>
  );
}
