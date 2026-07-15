import { useEffect } from "react";

// Cinema-tier motion rig: Lenis driving scroll, bridged into GSAP's ticker with
// autoRaf disabled. Without the bridge the two run their own rAF loops and every
// scroll-linked effect stutters.
//
// Everything here is imported lazily and lives inside useEffect: a top-level
// lenis/gsap import would touch window during SSR and crash the render.
//
// Reveals are transform-only by contract. Nothing on this page waits at
// opacity 0 for an observer, so a full-page headless screenshot shows every
// section whether or not the trigger ever fired.
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let teardown: (() => void) | undefined;

    void Promise.all([
      import("lenis"),
      import("gsap"),
      import("gsap/ScrollTrigger"),
    ]).then(([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({ autoRaf: false, duration: 1.05 });
      const onLenisScroll = () => ScrollTrigger.update();
      lenis.on("scroll", onLenisScroll);

      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 30,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
      });

      teardown = () => {
        ctx.revert();
        gsap.ticker.remove(tick);
        lenis.off("scroll", onLenisScroll);
        lenis.destroy();
      };
    });

    return () => {
      cancelled = true;
      teardown?.();
    };
  }, []);

  return null;
}
