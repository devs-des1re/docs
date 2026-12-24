import { onCleanup, onMount } from "@krate/runtime";
import { tocLine } from "../../lib/toc-line";

const OFFSET = 140;
const LINE_X = 4;
const INSET = 6;

export default function TocTracker() {
  onMount(() => {
    const track = document.querySelector<HTMLElement>(".docs-toc-track");
    if (!track) return;

    const links = [
      ...track.querySelectorAll<HTMLAnchorElement>("a[href^='#']"),
    ];
    const headings = links.map((link) =>
      document.getElementById(decodeURIComponent(link.hash.slice(1))),
    );
    const [line, thumb] = track.querySelectorAll("path");
    const dot = track.querySelector<HTMLElement>(".docs-toc-dot");
    let stops: { start: number; end: number }[] = [];
    let frame = 0;

    const draw = () => {
      const steps = tocLine(
        links.map((link) => ({
          x: link.offsetLeft + LINE_X,
          top: link.offsetTop + INSET,
          bottom: link.offsetTop + link.offsetHeight - INSET,
        })),
      );
      const measure = (path: string) => {
        line.setAttribute("d", path);
        return line.getTotalLength();
      };

      stops = steps.map(({ start, end }) => ({
        start: measure(start),
        end: measure(end),
      }));
      const path = steps[steps.length - 1]?.end || "";
      line.setAttribute("d", path);
      thumb.setAttribute("d", path);
      dot?.style.setProperty("offset-path", `path("${path}")`);
    };

    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const atEnd =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= root.scrollHeight - 2;
      let current = 0;
      let last = 0;

      headings.forEach((heading, index) => {
        const top = heading?.getBoundingClientRect().top;
        if (top === undefined) return;
        if (top <= OFFSET) current = index;
        if (top < window.innerHeight) last = index;
      });
      if (atEnd) current = links.length - 1;
      last = Math.max(current, last);

      links.forEach((link, index) => {
        if (index === current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
        link.toggleAttribute("data-visible", index > current && index <= last);
      });

      if (!stops.length) return;
      const from = stops[current].start;
      const to = stops[last].end;
      const total = stops[stops.length - 1].end;
      thumb.style.strokeDasharray = `${to - from} ${total + 1}`;
      thumb.style.strokeDashoffset = `${-from}`;
      dot?.style.setProperty("offset-distance", `${to}px`);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const observer = new ResizeObserver(() => {
      if (!track.offsetHeight) return;
      draw();
      update();
      requestAnimationFrame(() => track.setAttribute("data-ready", ""));
    });

    update();
    observer.observe(track);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    onCleanup(() => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    });
  });

  return (
    <div class="docs-toc-line" aria-hidden="true">
      <svg>
        <path />
        <path class="docs-toc-thumb" />
      </svg>
      <span class="docs-toc-dot" />
    </div>
  );
}
