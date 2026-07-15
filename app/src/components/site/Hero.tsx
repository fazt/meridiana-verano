import { useRef } from "react";
import { SiteNav } from "./SiteNav";
import { CtaSlab } from "./cta/CtaSlab";
import { CtaBracket } from "./cta/CtaBracket";
import { HeroScrub } from "./HeroScrub";

// Board 1: massive image-first, restrained type anchored bottom-left over the
// empty sunlit half of the wall. Carries the Tier-1 scroll scrub.
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  return (
    <section ref={ref} id="top" className="relative min-h-dvh overflow-hidden">
      {/* Base layer. Always rendered, so the hero is a finished composition
          before any JS runs, under reduced motion, and in a headless shot. The
          scrub canvas paints over it; it never paints under a blank one. */}
      <img
        src="/assets/hero-sun.webp"
        alt="Hombre con camisa de lino apoyado en un muro de cal bajo el sol de mediodía, su sombra proyectada en ultramar"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-[74%_center] md:object-center"
      />
      <HeroScrub sectionRef={ref} />

      {/* Mobile-only scrim: the portrait crop puts the copy over stone rather
          than empty wall, so the type gets its own ground below md. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-chalk via-chalk/85 to-transparent md:hidden"
      />

      <SiteNav />

      <div className="relative mx-auto flex min-h-dvh max-w-[92rem] flex-col px-6 pt-24 pb-16 md:pb-24 lg:pl-24">
        {/* The brand name, set on the empty half of the wall like painted
            signage. Wide-tracked and airy against the headline's tight, dense
            display below, so the two read as different registers rather than
            competing for the same job. The re-rolled film keeps this third of
            the wall clean for the whole scrub, so it never loses its ground. */}
        <p className="mt-[10vh] font-display text-2xl tracking-[0.38em] uppercase md:mt-[14vh] md:text-4xl">
          Meridiana
        </p>

        <div className="mt-auto">
          <h1 className="max-w-[15ch] font-display text-4xl leading-[0.98] tracking-tighter md:text-6xl">
            El verano se mide por su sombra
          </h1>

          <div className="mt-8 flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-12 bg-ultramarine" />
            <p className="text-base leading-relaxed text-ink/70">
              Lino, rafia y algodón para las horas de más luz. Colección de
              verano.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
            <CtaSlab href="#coleccion">Ver la colección</CtaSlab>
            <CtaBracket href="#lookbook">Lookbook</CtaBracket>
          </div>
        </div>
      </div>
    </section>
  );
}
