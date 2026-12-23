import type { LayoutProps } from "../../types";

export default function SocialLinks({
  links,
}: {
  links: LayoutProps["socialLinks"];
}) {
  return (
    <>
      {links.map((item) => (
        <a
          class="docs-icon-button"
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={(item.icon || "")
            .split(":")
            .pop()!
            .replace(/-(fill|line)$/, "")}
        >
          <Icon name={item.icon || "mingcute:link-fill"} aria-hidden="true" />
        </a>
      ))}
    </>
  );
}
