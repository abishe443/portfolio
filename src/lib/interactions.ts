// Called from the shared pointer frame. Keep all geometry reads out of raw pointermove.
export function interactions() {
  let word: HTMLElement | null = null,
    spotlight: HTMLElement | null = null,
    card: HTMLElement | null = null,
    box: DOMRect | undefined;
  let release = 0;
  function reset() {
    clearTimeout(release);
    word?.removeAttribute("data-lift");
    word = null;
    if (card) {
      card.style.transform = "";
      card.removeAttribute("data-tilt");
    }
    card = null;
    spotlight = null;
    box = undefined;
  }
  function point(target: Element, x: number, y: number) {
    clearTimeout(release);
    const tile = target.closest<HTMLElement>("[data-project]");
    if (tile !== card) box = tile?.parentElement?.getBoundingClientRect();
    const next = target.closest<HTMLElement>("[data-word]");
    if (next !== word) {
      word?.removeAttribute("data-lift");
      word = next;
      word?.setAttribute("data-lift", "");
    }
    if (tile !== card) {
      if (card) {
        card.style.transform = "";
        card.removeAttribute("data-tilt");
      }
      card = tile;
      spotlight = tile?.querySelector<HTMLElement>(".card-spotlight") ?? null;
      card?.setAttribute("data-tilt", "");
    }
    if (!card || !box) return;
    const u = Math.min(1, Math.max(0, (x - box.left) / box.width));
    const v = Math.min(1, Math.max(0, (y - box.top) / box.height));
    card.style.transform =
      "perspective(1200px) rotateX(" +
      (0.5 - v) * 6 +
      "deg) rotateY(" +
      (u - 0.5) * 7 +
      "deg)";
    if (spotlight) spotlight.style.transform = `translate3d(${u * box.width}px,${v * box.height}px,0)`;
  }
  function end() {
    clearTimeout(release);
    release = window.setTimeout(reset, 240);
  }
  return { point, reset, end };
}

const PRESS_TARGET = [
  "button",
  ".surface-card",
  ".skill-chip",
  "[data-project]",
  ".stage-actions a",
  ".social-links a",
  "a[download]",
  "a.return-top",
  "#resume a",
  "header nav a",
  "header a[href='/#contact']",
  "footer nav a",
  "a[href^='/projects/']",
  "[data-wave-container]",
].join(",");

const fades = new WeakMap<HTMLElement, Animation>();

export function fadeOnClick(event: MouseEvent) {
  if (!(event.target instanceof Element) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const host = event.target.closest<HTMLElement>(PRESS_TARGET);
  if (!host || host.matches(":disabled, [aria-disabled='true']")) return;

  fades.get(host)?.cancel();
  const fade = host.animate(
    [{ opacity: 1 }, { opacity: 0.86, offset: 0.24 }, { opacity: 1 }],
    { duration: 650, easing: "ease-out" },
  );
  fades.set(host, fade);
  fade.onfinish = () => fades.delete(host);
}
