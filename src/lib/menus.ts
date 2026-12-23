import { closeOverlay } from "@krate/components";

export function dismissOutside(selector: string) {
  const close = (event: PointerEvent) => {
    const inside = (event.target as Element).closest(selector);

    document.querySelectorAll(selector).forEach((menu) => {
      if (menu !== inside) closeOverlay(menu);
    });
  };

  document.addEventListener("pointerdown", close);
  return () => document.removeEventListener("pointerdown", close);
}

export function nameMenus(selector: string) {
  document.querySelectorAll(selector).forEach((menu) => {
    const label = [...(menu.querySelector("[role=button]")?.children || [])]
      .map((part) => part.textContent)
      .filter(Boolean)
      .join(" ");

    menu.querySelector("[role=dialog]")?.setAttribute("aria-label", label);
  });
}
