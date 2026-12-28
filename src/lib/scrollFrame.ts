// A single passive subscription batches work across the navigation, ring and portrait.
const updates = new Set<() => void>();
let frame = 0;
function flush() {
  frame = 0;
  updates.forEach((update) => update());
}
export function requestScrollFrame() {
  if (!frame) frame = requestAnimationFrame(flush);
}
export function onScrollFrame(update: () => void) {
  updates.add(update);
  if (updates.size === 1)
    window.addEventListener("scroll", requestScrollFrame, { passive: true });
  return () => {
    updates.delete(update);
    if (!updates.size) {
      window.removeEventListener("scroll", requestScrollFrame);
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}
