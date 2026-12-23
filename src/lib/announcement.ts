const KEY = "docs-announcement";

let current = "";
let watching = false;

function isDismissed() {
  try {
    return localStorage.getItem(KEY) === current;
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

export function watchAnnouncement(text: string) {
  current = text;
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
    localStorage.setItem(KEY, text);
  } catch {
    document
      .querySelectorAll(".docs-announcement")
      .forEach((element) => element.remove());
    return;
  }
  sync();
}
