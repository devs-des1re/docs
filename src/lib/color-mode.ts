export type ColorMode = "light" | "dark" | "system";

let watching = false;

function prefersDark() {
  return window.matchMedia("(prefers-color-scheme: dark)");
}

function stored(key: string) {
  try {
    const value = localStorage.getItem(key);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function resolve(key: string, fallback: ColorMode) {
  const mode = stored(key) || fallback;

  if (mode !== "system") return mode;
  return prefersDark().matches ? "dark" : "light";
}

function apply(mode: string) {
  document.documentElement.dataset.theme = mode;
  label();
}

function label() {
  const dark = document.documentElement.dataset.theme === "dark";

  document
    .querySelectorAll<HTMLElement>(".docs-theme-toggle")
    .forEach((button) => {
      button.setAttribute(
        "aria-label",
        (dark ? button.dataset.lightLabel : button.dataset.darkLabel) || "",
      );
    });
}

export function watchColorMode(key: string, fallback: ColorMode) {
  const root = document.documentElement;
  const restore = () => {
    if (!root.dataset.theme) apply(resolve(key, fallback));
  };

  restore();
  label();
  if (watching) return;

  watching = true;
  new MutationObserver(restore).observe(root, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  prefersDark().addEventListener("change", () => apply(resolve(key, fallback)));
}

function crossFade(update: () => void) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (still || !document.startViewTransition) update();
  else document.startViewTransition(update);
}

export function toggleColorMode(key: string) {
  crossFade(() => {
    const mode =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";

    apply(mode);
    try {
      localStorage.setItem(key, mode);
    } catch {
      return;
    }
  });
}
