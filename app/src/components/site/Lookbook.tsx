import { CtaFramed } from "./cta/CtaFramed";
import type { Look } from "./data";

// Board 4: a horizontal cinema rail. Layered crop frames ride a hairline that
// runs off the right edge of the viewport, each frame pinned to the hour it was
// shot. Native horizontal scrolling, so it stays swipeable on touch and
// keyboard-reachable on desktop without a custom carousel.
//
// Frames sit at alternating heights: the rail is a timeline, not a row of cards.
const LIFT = ["md:mt-0", "md:mt-14", "md:mt-6", "md:mt-20"];

export function Lookbook({ looks }: { looks: Look[] }) {
  return (
    <section id="lookbook" className="rule-t overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-[92rem] px-6 text-center lg:pl-24">
        <h2
          data-reveal
          className="mx-auto max-w-[10ch] font-display text-5xl leading-[0.95] tracking-tighter md:text-7xl"
        >
          Un día completo
        </h2>
        <p className="mx-auto mt-6 max-w-[46ch] text-base leading-relaxed text-ink/70">
          Cuatro horas de un mismo día, de la primera luz al último calor.
        </p>
      </div>

      <div className="relative mt-16">
        {/* the rail the frames ride */}
        <span
          aria-hidden="true"
          className="absolute top-1/2 right-0 left-0 h-px bg-ink/20"
        />

        <div className="relative flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 lg:pl-24 [scrollbar-width:thin]">
          {looks.map((look, index) => (
            <figure
              key={look.ref}
              className={`w-[76vw] shrink-0 snap-start sm:w-[46vw] lg:w-[26vw] ${LIFT[index % 4]}`}
            >
              <div className="flex items-center gap-3 pb-3">
                <span className="text-xs tabular-nums text-ultramarine">
                  {look.hour}
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-ink/20" />
                <span className="text-xs tabular-nums text-ink/45">{look.ref}</span>
              </div>

              <div className="relative border border-ink/15 p-2">
                <div className="relative">
                  <img
                    src={look.image}
                    alt={look.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-3/4 w-full object-cover"
                  />
                  <CtaFramed to="/tienda">Ver look</CtaFramed>
                </div>
              </div>

              <figcaption className="pt-3 text-sm text-ink/60">
                {look.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
