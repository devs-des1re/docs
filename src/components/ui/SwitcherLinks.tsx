import type { SwitcherItem } from "../../types";

type SwitcherLinksProps = {
  items: SwitcherItem[];
  current?: string;
  languages?: boolean;
};

export default function SwitcherLinks(props: SwitcherLinksProps) {
  return (
    <ul class="docs-switcher-list">
      {props.items.map((item) => (
        <li>
          <Link
            class="docs-switcher-link"
            href={item.url}
            lang={props.languages ? item.code : undefined}
            data-active={item.code === props.current ? "true" : undefined}
          >
            <span>{item.label}</span>
            {item.code === props.current && (
              <Icon name="mingcute:check-line" aria-hidden="true" />
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
