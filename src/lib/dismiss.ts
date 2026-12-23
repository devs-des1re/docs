import { closeOverlay } from "@krate/components";

export function dismissOutside(ids: string[]) {
  const close = (event: PointerEvent) => {
    const target = event.target as Element;

    for (const id of ids) {
      if (document.querySelector(id) && !target.closest(id)) closeOverlay(id);
    }
  };

  document.addEventListener("pointerdown", close);
  return () => document.removeEventListener("pointerdown", close);
}
