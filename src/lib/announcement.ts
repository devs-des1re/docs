export const dismissedKey = (text: string) => `docs-announcement:${text}`;

let watching = false;

function isDismissed() {
  const bar = document.querySelector<HTMLElement>(".docs-announcement");
  const text = bar?.dataset.dismissible;
  if (!text) return false;

  try {
    return localStorage.getItem(dismissedKey(text)) !== null;
  } catch {
    return false;
  }
}

function sync() {
  const root = document.documentElement;
  const dismissed = isDismissed();

  if (dismissed && root.dataset.announcement !== "hidden") {
    root.dataset.announcement = "hidden";
  }
  if (!dismissed && root.dataset.announcement) delete root.dataset.announcement;
}

export function watchAnnouncement() {
  sync();
  if (watching) return;

  watching = true;
  new MutationObserver(sync).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-announcement"],
  });
}

export function dismissAnnouncement(text: string) {
  try {
    localStorage.setItem(dismissedKey(text), "1");
  } catch {
    document
      .querySelectorAll(".docs-announcement")
      .forEach((element) => element.remove());
    return;
  }
  sync();
}
