import { useEffect, useRef } from "react";
import { hours } from "./data";

// The brief's second-read moment, placed exactly once, page-wide: a hairline
// meridian laid down the left edge and ticked with the hours of a summer day.
// A marker rides it as you scroll, so the page reads its own position the way a
// sundial reads the sun.
//
// SSR-safe and screenshot-safe: the rail paints complete at --rail-progress: 0
// (first light) with no JS. Scroll only moves the marker.
export function MeridianRail() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      el.style.setProperty("--rail-progress", String(Math.min(1, Math.max(0, progress))));
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      // Desktop-only: below lg the viewport has no margin to spare, so the rail
      // is dropped rather than cramped (declared in design-brief.md).
      className="pointer-events-none fixed top-0 bottom-0 left-0 z-40 hidden w-16 select-none lg:block"
      style={{ ["--rail-progress" as string]: 0 }}
    >
      <div className="relative mx-auto flex h-full w-px flex-col justify-between bg-ink/20 py-24">
        {hours.map((hour) => (
          <div key={hour} className="relative flex items-center">
            <span className="absolute left-0 h-px w-2 -translate-x-full bg-ink/25" />
            <span className="absolute left-0 -translate-x-[2.6rem] text-[0.6rem] tabular-nums text-ink/45">
              {String(hour).padStart(2, "0")}
            </span>
          </div>
        ))}

        {/* the marker: the page's own hour. Square, like every other corner on
            the page, rather than the dot the board sketched. */}
        <span
          className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 bg-ultramarine"
          style={{
            top: "calc(6rem + (100% - 12rem) * var(--rail-progress))",
          }}
        />
      </div>
    </div>
  );
}
