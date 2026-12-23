import { LinkButton } from "@krate/components";
import type { Hero } from "../../types";

export default function HeroBlock({ hero }: { hero: Hero }) {
  return (
    <section class="docs-hero">
      {hero.image && (
        <img
          class="docs-hero-image"
          src={hero.image}
          alt=""
          width="112"
          height="112"
        />
      )}
      <h1>{hero.title}</h1>
      {hero.tagline && <p class="docs-hero-tagline">{hero.tagline}</p>}
      {hero.actions && hero.actions.length > 0 && (
        <div class="docs-hero-actions">
          {hero.actions.map((action) => (
            <LinkButton
              href={action.link}
              size="lg"
              variant={action.variant === "secondary" ? "secondary" : "primary"}
            >
              {action.text}
            </LinkButton>
          ))}
        </div>
      )}
    </section>
  );
}
