import { Link } from "@tanstack/react-router";
import type { Product } from "./data";

// One catalog card, shared by the home section and /tienda so the two never
// drift apart. Hairline rules carry the data; nothing here is a raised card.
//
// No button: the whole surface is the link, which is the affordance
// (design-brief.md, "Rationed-garment budget").
export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/tienda/$slug"
      params={{ slug: product.slug }}
      className="group/card block"
    >
      <div className="flex items-center gap-4">
        <span className="text-xs tabular-nums text-ultramarine">{product.ref}</span>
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
          <h3 className="font-display text-lg tracking-tight transition-colors duration-300 group-hover/card:text-ultramarine">
            {product.name}
          </h3>
          <p className="mt-1 text-sm text-ink/55">{product.materialDetail}</p>
        </div>
        <p className="shrink-0 text-sm tabular-nums">{product.price} €</p>
      </div>
    </Link>
  );
}
