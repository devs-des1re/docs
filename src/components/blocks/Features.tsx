import { CardGrid } from "@krate/components";
import type { Feature } from "../../types";

export default function Features({ items }: { items: Feature[] }) {
  return (
    <CardGrid class="docs-features">
      {items.map((item) => (
        <div class="docs-feature">
          {item.icon && (
            <span class="docs-feature-icon">
              <Icon name={item.icon} aria-hidden="true" />
            </span>
          )}
          <h2>
            {item.link ? (
              <Link class="docs-feature-link" href={item.link}>
                {item.title}
              </Link>
            ) : (
              item.title
            )}
          </h2>
          <p>{item.text}</p>
        </div>
      ))}
    </CardGrid>
  );
}
