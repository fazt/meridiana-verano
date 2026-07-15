import { CtaInline } from "./cta/CtaInline";

// Board 6: a full-bleed ultramarine field, inverted classic. A gnomon rod stands
// at the top and throws one long diagonal shadow across the block, which is the
// only ornament the section gets.
export function Newsletter() {
  return (
    <section
      id="newsletter"
      className="relative overflow-hidden bg-ultramarine-deep py-24 md:py-32"
    >
      {/* the gnomon and its shadow, built from the same two shapes a real one
          has: the rod, and the dark it throws */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute top-0 left-1/2 h-24 w-px bg-chalk-lit/70" />
        <span
          className="absolute top-24 left-1/2 h-[38rem] w-40 origin-top-left bg-gradient-to-b from-ink/25 to-transparent"
          style={{ transform: "skewX(58deg) skewY(-6deg)" }}
        />
      </div>

      <div className="relative mx-auto max-w-[92rem] px-6 text-center lg:pl-24">
        <h2
          data-reveal
          className="mx-auto max-w-[16ch] font-display text-4xl leading-[0.98] tracking-tighter text-chalk-lit md:text-6xl"
        >
          Escribimos al mediodía
        </h2>
        <p className="mx-auto mt-6 max-w-[44ch] text-base leading-relaxed text-chalk-lit/70">
          Una carta al mes con las piezas nuevas y poco más.
        </p>

        <CtaInline />
      </div>
    </section>
  );
}
