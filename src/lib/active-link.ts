import type { NavLink } from "../types";

function normalize(path: string) {
  return path.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
}

export function activeLink(links: NavLink[], path: string) {
  const current = normalize(path);
  let active = "";
  let longest = 0;

  for (const { link } of links) {
    if (!link.startsWith("/") || link.startsWith("//")) continue;

    const target = normalize(link);
    const matches =
      target === current ||
      (target !== "/" && current.startsWith(target + "/"));

    if (matches && target.length > longest) {
      active = link;
      longest = target.length;
    }
  }

  return active;
}
