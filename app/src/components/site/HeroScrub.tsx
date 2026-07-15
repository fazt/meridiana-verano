import { useEffect, useRef, type RefObject } from "react";

// The Tier-1 mechanic (design-brief.md, "A1 — Single-shot hero scrub"). Scroll
// plays the hero film: the sun descends and the ultramarine shadow swings across
// the limewash as the visitor moves down the page.
//
// The canvas paints OVER the hero's <img>, which stays in the DOM as the base
// layer. So with no JS, before the frames land, or under reduced motion, the
// composed still is what renders. Nothing here can leave the hero blank.
//
// No pin and no sticky wrapper: the scrub binds to the hero's own 100dvh of
// scroll, which keeps the pin-spacer dead-band out of full-page screenshots.

const FRAME_COUNT = 101;

const frameUrl = (index: number) =>
  `/frames/hero/${String(index + 1).padStart(3, "0")}.webp`;

export function HeroScrub({ sectionRef }: { sectionRef: RefObject<HTMLElement | null> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const frames: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
    let currentIndex = 0;
    let cancelled = false;
    let teardown: (() => void) | undefined;

    // While the tail of the sequence is still streaming, hold the closest frame
    // we do have rather than dropping to a blank canvas.
    const nearestLoaded = (index: number) => {
      if (frames[index]) return frames[index];
      for (let offset = 1; offset < FRAME_COUNT; offset += 1) {
        const before = frames[index - offset];
        if (before) return before;
        const after = frames[index + offset];
        if (after) return after;
      }
      return null;
    };

    const draw = (index: number) => {
      const image = nearestLoaded(index);
      if (!image) return;
      const { width, height } = canvas;
      const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
      const w = image.naturalWidth * scale;
      const h = image.naturalHeight * scale;
      ctx.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
    };

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      draw(currentIndex);
    };

    const load = (index: number) =>
      new Promise<void>((resolve) => {
        const image = new Image();
        image.decoding = "async";
        image.onload = () => {
          frames[index] = image;
          resolve();
        };
        image.onerror = () => resolve();
        image.src = frameUrl(index);
      });

    void load(0).then(async () => {
      if (cancelled) return;

      // Paint frame 1 the moment it lands, then stream the rest behind it.
      resize();
      window.addEventListener("resize", resize, { passive: true });

      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
        onUpdate: (self) => {
          const index = Math.min(
            FRAME_COUNT - 1,
            Math.max(0, Math.round(self.progress * (FRAME_COUNT - 1))),
          );
          if (index === currentIndex) return;
          currentIndex = index;
          draw(index);
        },
      });

      teardown = () => {
        trigger.kill();
        window.removeEventListener("resize", resize);
      };

      for (let index = 1; index < FRAME_COUNT; index += 1) {
        if (cancelled) return;
        await load(index);
        if (index === currentIndex) draw(index);
      }
    });

    return () => {
      cancelled = true;
      teardown?.();
    };
  }, [sectionRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
