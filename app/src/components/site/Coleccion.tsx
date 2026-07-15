import { products } from "./data";

// Board 2: top-left lead, then a diagonal staggered masonry of the six pieces.
// Hairline rules carry the catalog data rather than cards, since nothing here
// needs elevation to signal hierarchy.
//
// No button on the card, deliberately. Board 2 draws none, there is no cart
// behind it, and the card's own surface is the affordance (design-brief.md,
// "Rationed-garment budget").
//
// The stagger is the section's whole identity, so it is spelled out per column
// rather than left to a generic grid: each column starts lower than the last,
// and the cascade resets on the second row. Offsets are zeroed below lg, where
// the grid collapses to two columns and then one.
const STAGGER = ["lg:mt-0", "lg:mt-16", "lg:mt-32"];

export function Coleccion() {
  return (
    <section id="coleccion" className="plaster rule-b py-24 md:py-32">
      <div className="mx-auto max-w-[92rem] px-6 lg:pl-24">
        <p className="text-xs tracking-[0.2em] text-ultramarine uppercase">
          Verano 2026
        </p>
        <h2
          data-reveal
          className="mt-5 max-w-[12ch] font-display text-4xl leading-[0.98] tracking-tighter md:text-6xl"
        >
          Hecho para el sol
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <article
              key={product.ref}
              className={`group/card relative ${STAGGER[index % 3]}`}
            >
              <div className="flex items-center gap-4">
                <span className="text-xs tabular-nums text-ultramarine">
                  {product.ref}
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-ink/20" />
              </div>

              <div className="relative mt-5 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-3/4 w-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-[1.03]"
                />
              </div>

              <div className="mt-5 flex items-baseline justify-between gap-6 border-t border-ink/20 pt-4">
                <div>
                  <h3 className="font-display text-lg tracking-tight">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm text-ink/55">{product.material}</p>
                </div>
                <p className="shrink-0 text-sm tabular-nums">{product.price} €</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
