import type { NavLink } from "../../types";

type NavbarProps = {
  siteTitle: string;
  home: string;
  links: NavLink[];
};

export default function Navbar({ siteTitle, home, links }: NavbarProps) {
  return (
    <header class="docs-navbar">
      <Link class="docs-navbar-title" href={home}>
        {siteTitle}
      </Link>
      <nav class="docs-navbar-links" aria-label="Primary">
        {links.map((item) => (
          <Link class="docs-navbar-link" href={item.link}>
            {item.text}
          </Link>
        ))}
      </nav>
    </header>
  );
}
