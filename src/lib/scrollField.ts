// Rasterize the existing contours once per size, sharing each layer across themes.
// Scroll movement is a compositor transform on the finished bitmap.
export function paintField(canvas: HTMLCanvasElement, layer: 0 | 1) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const width = innerWidth,
    height = innerHeight;
  const density = Math.min(
    devicePixelRatio,
    layer ? 0.7 : 1.15,
    Math.sqrt(2000000 / (width * height)),
  );
  canvas.width = Math.round(width * density);
  canvas.height = Math.round(height * density);
  ctx.setTransform(density, 0, 0, density, 0, 0);
  const compact = width < 760;
  if (layer === 0) {
    const glowX = width * 0.72,
      glowY = height * 0.77;
    const halo = ctx.createRadialGradient(
      glowX,
      glowY,
      0,
      glowX,
      glowY,
      Math.max(width, height) * 0.48,
    );
    halo.addColorStop(0, "#0891b258");
    halo.addColorStop(0.55, "#0e749030");
    halo.addColorStop(1, "transparent");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, width, height);
  }
  const gradient = ctx.createLinearGradient(0, 0, width, 0);
  gradient.addColorStop(0, "#0891b2");
  gradient.addColorStop(0.32, "#0e7490");
  gradient.addColorStop(0.66, "#52cbff");
  gradient.addColorStop(1, "#22d3ee");
  ctx.strokeStyle = gradient;
  const lines = compact ? 18 : 32;

  const t = layer * 2.2;
  const drift = Math.sin(t) * 0.23;
  const sway = Math.cos(t * 0.91) * 0.14;
  for (let i = 0; i <= lines; i++) {
    const f = i / lines - 0.5;
    const start = 0.84 + f * 0.26 + drift + layer * 0.13;
    const bend = 0.62 + Math.sin(t + 0.4) * 0.23;
    const end = 0.22 + f * 0.42 + Math.sin(t * 1.21) * 0.25 - layer * 0.1;
    ctx.beginPath();
    ctx.moveTo(-0.05 * width, start * height);
    ctx.bezierCurveTo(
      width * 0.22,
      height * (start + 0.18 - f * 0.47),
      width * (0.4 + sway),
      height * (bend - 0.15 + f * 0.66),
      width * 0.62,
      height * (bend + 0.05 + f * 0.25),
    );
    ctx.bezierCurveTo(
      width * (0.82 - sway),
      height * (bend + 0.24 - f * 0.22),
      width * (0.81 + f * 0.14),
      height * (end - 0.05),
      width * 1.06,
      height * end,
    );
    ctx.globalAlpha =
      0.48 *
      (layer ? 0.78 : 1) *
      (compact ? 0.78 : 1) *
      (0.5 + 0.5 * Math.cos(f * 3));
    ctx.lineWidth = i % 8 === 0 ? 1.65 : 1.0;
    ctx.stroke();
  }
  // Bake the two full-screen CSS fades into the cached bitmaps. The GPU
  // can now move each wave directly without a mask pass on every frame.
  const slope = Math.tan(Math.PI / 90);
  const dx = (width + height * slope) / (1 + slope * slope);
  const dy = dx * slope;
  const mask = ctx.createLinearGradient(
    (width - dx) / 2, (height - dy) / 2,
    (width + dx) / 2, (height + dy) / 2,
  );
  mask.addColorStop(0.15, "transparent");
  mask.addColorStop(0.37, "#0001");
  mask.addColorStop(0.9, "#000a");
  ctx.globalCompositeOperation = "destination-in";
  ctx.globalAlpha = 0.72;
  ctx.fillStyle = mask;
  ctx.fillRect(0, 0, width, height);
}
