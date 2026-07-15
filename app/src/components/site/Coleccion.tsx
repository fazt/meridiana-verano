import { ProductCard } from "./ProductCard";
import { CtaBand } from "./cta/CtaBand";
import type { Product } from "./data";

// Board 2: top-left lead, then a diagonal staggered masonry. The home shows the
// pieces flagged `featured` in the panel and hands off to /tienda for the rest;
// the catalog page owns filtering and search.
//
// The stagger is the section's whole identity, so it is spelled out per column
// rather than left to a generic grid: each column starts lower than the last,
// and the cascade resets on the second row. Offsets are zeroed below lg, where
// the grid collapses to two columns and then one.
const STAGGER = ["lg:mt-0", "lg:mt-16", "lg:mt-32"];

export function Coleccion({
  products,
  total,
}: {
  products: Product[];
  total: number;
}) {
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
            <div key={product.slug} className={STAGGER[index % 3]}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <CtaBand to="/tienda" count={total} />
      </div>
    </section>
  );
}
