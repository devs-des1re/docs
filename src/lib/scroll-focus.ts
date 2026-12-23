export function watchScrollers(selector: string) {
  const observer = new ResizeObserver((entries) => {
    for (const { target } of entries) {
      if (target.scrollWidth > target.clientWidth) {
        target.setAttribute("tabindex", "0");
      } else {
        target.removeAttribute("tabindex");
      }
    }
  });

  document
    .querySelectorAll(selector)
    .forEach((element) => observer.observe(element));

  return () => observer.disconnect();
}
