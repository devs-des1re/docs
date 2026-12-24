import type { SocialLink } from "../types";

export function socialName({ icon, url }: SocialLink) {
  if (icon) {
    return icon
      .split(":")
      .pop()!
      .replace(/-(fill|line)$/, "");
  }

  const address = (url || "").replace(/^[a-z]+:(\/\/)?(www\.)?/i, "");
  return address.split(/[/?#]/)[0] || address;
}
