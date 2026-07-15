import { useEffect, type RefObject } from "react";

// The Tier-1 mechanic's input layer (design-brief.md, "B2 — Grade-shift
// interaction pair"). Writes --sx/--sy on the hero; the mask itself lives in
// CSS (.sun-sweep) so the composed state paints server-side with no JS.
//
// The smoothing is a hand-rolled critically-damped lerp rather than a GSAP
// quickTo. This is the page's signature mechanic, so it does not get to depend
// on a library parsing CSS custom properties correctly, and it keeps gsap off
// the hero's path entirely.
//
// The pool of shade is clamped away from the bottom-left type zone: it tracks
// the pointer everywhere, but can never darken the headline underneath itself.
const X_MIN = 34;
const X_MAX = 96;
const Y_MIN = 22;
const Y_MAX = 78;

// Matches the rest position baked into .sun-sweep, so JS picks up exactly where
// the server-rendered frame left off.
const REST_X = 78;
const REST_Y = 46;

const EASE = 0.12;
const EPSILON = 0.01;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const remap = (t: number, min: number, max: number) => min + clamp(t, 0, 1) * (max - min);

export function useSunSweep(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Reduced motion keeps the composed sunlit grade; CSS drops the mask, so
    // there is nothing to drive.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetX = REST_X;
    let targetY = REST_Y;
    let currentX = REST_X;
    let currentY = REST_Y;
    let frame = 0;

    const step = () => {
      currentX += (targetX - currentX) * EASE;
      currentY += (targetY - currentY) * EASE;
      node.style.setProperty("--sx", currentX.toFixed(2));
      node.style.setProperty("--sy", currentY.toFixed(2));

      if (
        Math.abs(targetX - currentX) < EPSILON &&
        Math.abs(targetY - currentY) < EPSILON
      ) {
        frame = 0;
        return;
      }
      frame = window.requestAnimationFrame(step);
    };

    const kick = () => {
      if (!frame) frame = window.requestAnimationFrame(step);
    };

    let teardown: () => void;

    if (window.matchMedia("(pointer: fine)").matches) {
      const onMove = (event: PointerEvent) => {
        const rect = node.getBoundingClientRect();
        targetX = remap((event.clientX - rect.left) / rect.width, X_MIN, X_MAX);
        targetY = remap((event.clientY - rect.top) / rect.height, Y_MIN, Y_MAX);
        kick();
      };
      node.addEventListener("pointermove", onMove, { passive: true });
      teardown = () => node.removeEventListener("pointermove", onMove);
    } else {
      // Coarse pointer: scroll drags the shade across the upper right, leaving
      // the bottom-anchored copy lit.
      const onScroll = () => {
        const rect = node.getBoundingClientRect();
        const progress = clamp(-rect.top / Math.max(1, rect.height), 0, 1);
        targetX = remap(progress, 46, 92);
        targetY = remap(progress, 18, 54);
        kick();
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      teardown = () => window.removeEventListener("scroll", onScroll);
    }

    return () => {
      teardown();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [ref]);
}
