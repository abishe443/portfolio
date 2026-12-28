// Called from the shared pointer frame. Keep all geometry reads out of raw pointermove.
export function interactions() {
  let word: HTMLElement | null = null,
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
    box = undefined;
  }
  function point(target: Element, x: number, y: number) {
    clearTimeout(release);
    const next = target.closest<HTMLElement>("[data-word]");
    if (next !== word) {
      word?.removeAttribute("data-lift");
      word = next;
      word?.setAttribute("data-lift", "");
    }
    const tile = target.closest<HTMLElement>("[data-project]");
    if (tile !== card) {
      if (card) {
        card.style.transform = "";
        card.removeAttribute("data-tilt");
      }
      card = tile;
      box = tile?.parentElement?.getBoundingClientRect();
    }
    if (!card || !box) return;
    const u = Math.min(1, Math.max(0, (x - box.left) / box.width));
    const v = Math.min(1, Math.max(0, (y - box.top) / box.height));
    card.setAttribute("data-tilt", "");
    card.style.transform =
      "perspective(1200px) rotateX(" +
      (0.5 - v) * 6 +
      "deg) rotateY(" +
      (u - 0.5) * 7 +
      "deg)";
    card.style.setProperty("--spot-x", u * box.width + "px");
    card.style.setProperty("--spot-y", v * box.height + "px");
  }
  function end() {
    clearTimeout(release);
    release = window.setTimeout(reset, 240);
  }
  return { point, reset, end };
}

export function ripple(target: Element, x: number, y: number) {
  const host = target.closest<HTMLElement>(
    "button,.surface-card,.skill-chip,[data-project],a[download],.stage-actions a,.return-top",
  );
  if (!host || host.matches(":disabled")) return;
  const bounds = host.getBoundingClientRect();
  const size = 2 * Math.hypot(bounds.width, bounds.height);
  const clip = document.createElement("span"),
    pulse = document.createElement("span");
  clip.className = "tap-clip";
  clip.setAttribute("aria-hidden", "true");
  pulse.style.cssText =
    "position:absolute;border-radius:50%;background:currentColor;width:" +
    size +
    "px;height:" +
    size +
    "px;left:" +
    (x - bounds.left - size / 2) +
    "px;top:" +
    (y - bounds.top - size / 2) +
    "px";
  clip.append(pulse);
  host.append(clip);
  const animation = pulse.animate(
    [
      { transform: "scale(0)", opacity: 0.23 },
      { transform: "scale(1)", opacity: 0 },
    ],
    { duration: 540, easing: "ease-out" },
  );
  const reduced = matchMedia("(prefers-reduced-motion:reduce)");
  const cancel = () => animation.cancel();
  reduced.addEventListener("change", cancel, { once: true });
  animation.onfinish = animation.oncancel = () => {
    reduced.removeEventListener("change", cancel);
    clip.remove();
  };
}
