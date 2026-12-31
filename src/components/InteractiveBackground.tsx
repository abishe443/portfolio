"use client";
import { fadeOnClick, interactions } from "@/lib/interactions";
import { onScrollFrame } from "@/lib/scrollFrame";

import { useEffect, useRef } from "react";
import { portraitWave } from "@/lib/portraitWave";
import { usePathname } from "next/navigation";
import { paintField } from "@/lib/scrollField";

export function InteractiveBackground() {
  const path = usePathname();
  const field = useRef<HTMLCanvasElement>(null);
  const rear = useRef<HTMLCanvasElement>(null);
  const pointer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const canvas = field.current,
      cursor = pointer.current;
    const back = rear.current;
    if (!canvas || !back || !cursor) return;
    let width = 0,
      height = 0;
    const paint = () => {
      if (width === innerWidth && height === innerHeight) return;
      width = innerWidth;
      height = innerHeight;
      paintField(canvas, 0);
      paintField(back, 1);
    };
    let resizeFrame = 0;
    const repaint = () => {
      if (!resizeFrame)
        resizeFrame = requestAnimationFrame(() => {
          resizeFrame = 0;
          if (
            width !== innerWidth ||
            Math.abs(height - innerHeight) > 160 ||
            enabled.matches
          ) {
            hide();
            paint();
          }
        });
    };
    // The first paint belongs to the signature. Rasterize the two background
    // layers in separate idle periods before the curtain lifts.
    let idlePaint: number | undefined;
    let rearFrame = 0;
    const opening = document.querySelector(".opening");
    if (opening && !location.hash && !scrollY &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const startField = () => {
        if (width || height) return; // A resize already painted both layers.
        width = innerWidth;
        height = innerHeight;
        paintField(canvas, 0);
        rearFrame = requestAnimationFrame(() => paintField(back, 1));
      };
      if (window.requestIdleCallback) {
        idlePaint = window.requestIdleCallback(startField, { timeout: 650 });
      } else {
        rearFrame = requestAnimationFrame(startField);
      }
    } else paint();
    window.addEventListener("resize", repaint);
    const enabled = matchMedia(
      "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    const feedback = interactions();
    const reduce = matchMedia("(prefers-reduced-motion:reduce)");
    let touch = false;
    let frame = 0,
      x = 0,
      y = 0,
      target: Element | null = null,
      active: HTMLElement | null = null;
    let rect: DOMRect | undefined;
    const surface = document.querySelector<HTMLCanvasElement>(".portrait-wave");
    const photo = document.querySelector<HTMLImageElement>(
      ".portrait-trigger img",
    );
    let wave: ReturnType<typeof portraitWave>,
      power = 0,
      velocity = 0,
      last = scrollY,
      uPos = 0.5,
      vPos = 0.5;
    let attempted = false;
    function prepare() {
      if (attempted || !surface || !photo || !enabled.matches) return;
      if (scrolling || document.querySelector(".opening, [data-theme-toggle][aria-busy]")) {
        clearTimeout(idle);
        idle = window.setTimeout(prepare, 260);
        return;
      }
      if (!photo.naturalWidth) return;
      attempted = true;
      surface.width = Math.min(
        408,
        Math.round(surface.clientWidth * devicePixelRatio),
      );
      surface.height = Math.round(
        (surface.width * surface.clientHeight) / surface.clientWidth,
      );
      wave = portraitWave(surface, photo);
    }
    // Shader compilation can stall the final frames of the opening.
    let idle: number | undefined;
    let idleCallback: number | undefined;
    if (surface && enabled.matches) {
      idle = window.setTimeout(() => {
        if (window.requestIdleCallback) idleCallback = window.requestIdleCallback(prepare);
        else prepare();
      }, document.querySelector(".opening") ? 3200 : 1100);
    }
    let previous = 0,
      slowFrames = 0;

    let pointerChanged = false,
      scrolling = false,
      scrollTimer = 0;
    let locked: Element | null = null,
      box: DOMRect | undefined;
    function release() {
      clearTimeout(scrollTimer);
      scrolling = false;
      pointerChanged = false;
      reset();
      if (back?.parentElement) back.parentElement.style.transform = "";
      locked = null;
      box = undefined;
      target = null;
      cursor?.removeAttribute("data-tracking");
      cursor?.removeAttribute("data-direction");
      document.documentElement.removeAttribute("data-pointer");
    }

    function reset() {
      if (active) active.style.transform = "";
      active = null;
      rect = undefined;
    }
    function hide() {
      feedback.reset();
      touch = false;
      cancelAnimationFrame(frame);
      frame = 0;
      release();
      power = velocity = 0;
      if (surface) surface.style.opacity = "0";
    }
    function draw(time: number) {
      frame = 0;
      if (!cursor) return;
      if (touch) {
        const under = document.elementFromPoint(x, y);
        if (under) feedback.point(under, x, y);
        return;
      }
      const link = scrolling ? null : (target?.closest(".brand-mark, .nav-name, a, button") ?? null);
      if (
        pointerChanged &&
        (link !== locked || link?.closest("[data-project],[data-magnetic]"))
      ) {
        locked = link;
        box = locked?.getBoundingClientRect();
      }
      if (pointerChanged && target && !scrolling) {
        // Reuse the cursor bounds and move a static gradient once per frame.
        if (box && link?.classList.contains("water-cta")) {
          const glow = link.querySelector<HTMLElement>(".water-cta-glow");
          if (glow) glow.style.transform = `translate3d(${x - box.left}px,${y - box.top}px,0)`;
        }
        feedback.point(target, x, y);
      }
      if (
        pointerChanged &&
        target &&
        !scrolling &&
        target.closest(".portrait-trigger")
      ) {
        prepare();
        const bounds =
          (active?.matches(".portrait-trigger") && rect) ||
          target.closest(".portrait-trigger")!.getBoundingClientRect();
        uPos = (x - bounds.left) / bounds.width;
        vPos = (y - bounds.top) / bounds.height;
        power = 0.82;
      }
      if (surface && wave) {
        if (power > 0.014 || Math.abs(velocity) > 0.014) {
          if (previous && time - previous > 24 && time - previous < 100)
            slowFrames++;
          else slowFrames = Math.max(0, slowFrames - 0.1);
          previous = time;
          wave.draw(uPos, vPos, 0, 0, time * 0.009, power, velocity);
          surface.style.opacity = String(
            Math.min(1, Math.max(power, Math.abs(velocity)) * 7),
          );
          power *= 0.89;
          velocity *= 0.8;
          frame = requestAnimationFrame(draw);
        } else surface.style.opacity = "0";
      }
      if (!target || !pointerChanged) return;
      pointerChanged = false;
      if (!scrolling && width && height && back?.parentElement) {
        const driftX = (x / width - 0.5) * 36,
          driftY = (y / height - 0.5) * 48;
        back.parentElement.style.transform =
          "translate3d(" + driftX + "px," + driftY + "px,0)";
      }
      const next = scrolling
        ? null
        : (target.closest<HTMLElement>("[data-magnetic],.portrait-trigger") ??
          null);
      if (next !== active) {
        reset();
        active = next;
        rect = active?.getBoundingClientRect();
      }
      if (active && rect) {
        const u = Math.max(
          -1,
          Math.min(1, ((x - rect.left) * 2) / rect.width - 1),
        );
        const v = Math.max(
          -1,
          Math.min(1, ((y - rect.top) * 2) / rect.height - 1),
        );
        active.style.transform = active.hasAttribute("data-magnetic")
          ? `translate3d(${u * 3}px,${v * 3}px,0)`
          : `perspective(900px) scale(1.035) rotateX(${-v * 2}deg) rotateY(${u * 2}deg)`;
      }
      cursor.toggleAttribute("data-locked", !!link);
      const left = box ? box.left - 5 : x - 10,
        right = box ? box.right : x + 5,
        top = box ? box.top - 5 : y - 10,
        bottom = box ? box.bottom : y + 5;
      const positions = [
        [x - 2, y - 2],
        [left, top],
        [right, top],
        [left, bottom],
        [right, bottom],
      ];
      positions.forEach(([a, b], i) => {
        (cursor.children[i] as HTMLElement).style.transform =
          "translate3d(" + a + "px," + b + "px,0)";
      });
      if (!cursor.hasAttribute("data-tracking")) {
        cursor.setAttribute("data-tracking", "");
        document.documentElement.setAttribute("data-pointer", "");
      }
    }
    function press(e: PointerEvent) {
      if (
        !e.isPrimary ||
        (e.button !== 0 && e.pointerType !== "touch") ||
        reduce.matches ||
        !(e.target instanceof Element)
      )
        return;
      if (e.pointerType !== "mouse") {
        hide();
        touch = true;
        feedback.point(e.target, e.clientX, e.clientY);
      }
    }
    function lift() {
      if (touch) {
        touch = false;
        feedback.end();
      }
    }
    function move(e: PointerEvent) {
      if (touch && e.pointerType !== "mouse") {
        x = e.clientX;
        y = e.clientY;
        if (!frame) frame = requestAnimationFrame(draw);
        return;
      }
      if (
        !enabled.matches ||
        e.pointerType === "touch" ||
        !(e.target instanceof Element) ||
        e.target.closest("dialog,input,textarea,select,[contenteditable=true]")
      )
        return hide();
      x = e.clientX;
      y = e.clientY;
      target = e.target;
      pointerChanged = true;
      scrolling = false;

      if (!frame) frame = requestAnimationFrame(draw);
    }
    function onScroll() {
      if (!enabled.matches) return;
      if (target) {
        if (!scrolling) {
          feedback.reset();
          scrolling = true;
          pointerChanged = true;
          if (!frame) frame = requestAnimationFrame(draw);
        }
        const direction = scrollY > last ? "down" : "up";
        if (cursor && cursor.dataset.direction !== direction)
          cursor.dataset.direction = direction;
        clearTimeout(scrollTimer);
        scrollTimer = window.setTimeout(() => {
          scrolling = false;
          cursor?.removeAttribute("data-direction");
          const under = document.elementFromPoint(x, y);
          if (
            !under ||
            under.closest("dialog,input,textarea,select,[contenteditable=true]")
          )
            return hide();
          target = under;
          pointerChanged = true;
          if (!frame) frame = requestAnimationFrame(draw);
        }, 110);
      }
      const delta = scrollY - last;
      last = scrollY;
      if (!wave || slowFrames > 3 || last > innerHeight) return;
      velocity = Math.max(-1, Math.min(1, delta / 52));
      if (!frame) frame = requestAnimationFrame(draw);
    }
    window.addEventListener("click", fadeOnClick, true);
    window.addEventListener("pointerdown", press, { passive: true });
    window.addEventListener("pointerup", lift, { passive: true });
    window.addEventListener("pointercancel", hide, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    // Touch scrolling is already handled by the native scroll timelines.
    // Reconnect the pointer effects on hybrids when a mouse becomes active.
    let stopScroll: (() => void) | undefined;
    function connectMouse() {
      stopScroll?.();
      stopScroll = enabled.matches ? onScrollFrame(onScroll) : undefined;
      last = scrollY;
    }
    connectMouse();
    enabled.addEventListener("change", connectMouse);
    document.addEventListener("mouseleave", hide);
    document.addEventListener("keydown", hide);
    window.addEventListener("blur", hide);
    enabled.addEventListener("change", hide);
    return () => {
      hide();
      if (idlePaint !== undefined) window.cancelIdleCallback(idlePaint);
      cancelAnimationFrame(rearFrame);
      cancelAnimationFrame(resizeFrame);
      if (idleCallback !== undefined) window.cancelIdleCallback(idleCallback);
      wave?.dispose();
      clearTimeout(idle);
      window.removeEventListener("resize", repaint);
      window.removeEventListener("click", fadeOnClick, true);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", lift);
      window.removeEventListener("pointercancel", hide);
      window.removeEventListener("pointermove", move);
      stopScroll?.();
      enabled.removeEventListener("change", connectMouse);
      window.removeEventListener("blur", hide);
      document.removeEventListener("mouseleave", hide);
      document.removeEventListener("keydown", hide);
      enabled.removeEventListener("change", hide);
    };
  }, [path]);
  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
      >
        <div className="wave-depth">
          <div className="wave-scroll-rear">
            <canvas ref={rear} className="scroll-field rear-field" />
          </div>
        </div>
        <div className="wave-scroll-front">
          <canvas ref={field} className="scroll-field front-field" />
        </div>
      </div>
      <div ref={pointer} className="water-pointer" aria-hidden="true">
        <span />
        <i />
        <i />
        <i />
        <i />
      </div>
    </>
  );
}
