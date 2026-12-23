import type { MenuItem } from "../../types";

type MenuLinksProps = {
  items: MenuItem[];
  current?: string;
  languages?: boolean;
};

export default function MenuLinks(props: MenuLinksProps) {
  return (
    <ul class="docs-menu-list">
      {props.items.map((item) => (
        <li>
          <Link
            class="docs-menu-link"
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
