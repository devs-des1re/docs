import { onCleanup, onMount } from "@krate/runtime";

const OFFSET = 140;

export default function TocTracker() {
  onMount(() => {
    const links = [
      ...document.querySelectorAll<HTMLAnchorElement>(".docs-toc a[href^='#']"),
    ];
    const headings = links.map((link) =>
      document.getElementById(decodeURIComponent(link.hash.slice(1))),
    );
    let frame = 0;

    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const atEnd =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= root.scrollHeight - 2;
      let current = 0;

      headings.forEach((heading, index) => {
        if (heading && heading.getBoundingClientRect().top <= OFFSET) {
          current = index;
        }
      });
      if (atEnd) current = links.length - 1;

      links.forEach((link, index) => {
        if (index === current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    onCleanup(() => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    });
  });

  return <span hidden />;
}
