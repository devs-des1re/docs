import { closeOverlay, type OverlayChange } from "@krate/components";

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

export function returnFocus() {
  const restore = (event: Event) => {
    if ((event as CustomEvent<OverlayChange>).detail.open) return;

    const panel = document.activeElement?.closest("[data-ka=p]");
    if (!panel || panel.closest("[data-kz]") !== event.target) return;

    const modal = panel.getAttribute("aria-modal");
    panel.removeAttribute("aria-modal");
    document
      .querySelector<HTMLElement>(`[data-ka=t][aria-controls="${panel.id}"]`)
      ?.focus();
    if (modal) panel.setAttribute("aria-modal", modal);
  };

  document.addEventListener("krateopenchange", restore, true);
  return () => document.removeEventListener("krateopenchange", restore, true);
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

export function nameButtons(selector: string) {
  document.querySelectorAll(selector).forEach((button) => {
    button.setAttribute("aria-label", (button.textContent || "").trim());
  });
}
