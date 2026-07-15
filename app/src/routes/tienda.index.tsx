import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { SiteNav } from "../components/site/SiteNav";
import { SiteFooter } from "../components/site/SiteFooter";
import { ProductCard } from "../components/site/ProductCard";
import {
  CATEGORIES,
  MATERIALS,
  products,
  type Category,
  type Material,
} from "../components/site/data";

type TiendaSearch = {
  q?: string;
  categoria?: Category;
  material?: Material;
};

// Filters live in the URL, not in component state. That means the server renders
// the filtered result on first paint, a filtered view is a shareable link, and
// the back button walks the filter history the way a visitor expects.
export const Route = createFileRoute("/tienda/")({
  validateSearch: (search: Record<string, unknown>): TiendaSearch => {
    const q = typeof search.q === "string" ? search.q.trim() : "";
    const categoria = search.categoria as Category;
    const material = search.material as Material;
    return {
      q: q || undefined,
      categoria: CATEGORIES.includes(categoria) ? categoria : undefined,
      material: MATERIALS.includes(material) ? material : undefined,
    };
  },
  head: () => ({
    meta: [
      { title: "La colección | Meridiana" },
      {
        name: "description",
        content:
          "Doce piezas de verano en lino, algodón, rafia, acetato y cuero. Filtra por tipo y material.",
      },
      { property: "og:title", content: "La colección | Meridiana" },
    ],
  }),
  component: Tienda,
});

const matches = (
  haystack: string[],
  needle: string,
): boolean => haystack.join(" ").toLowerCase().includes(needle.toLowerCase());

function Tienda() {
  const { q, categoria, material } = Route.useSearch();
  const navigate = useNavigate({ from: "/tienda/" });

  // Seeded from the URL, so the server's markup and the first client render
  // agree. Typing filters immediately and the URL catches up behind it.
  const [term, setTerm] = useState(q ?? "");

  useEffect(() => {
    if (term.trim() === (q ?? "")) return;
    const id = window.setTimeout(() => {
      void navigate({
        search: (prev) => ({ ...prev, q: term.trim() || undefined }),
        replace: true,
      });
    }, 250);
    return () => window.clearTimeout(id);
  }, [term, q, navigate]);

  const results = products.filter((product) => {
    if (categoria && product.category !== categoria) return false;
    if (material && product.material !== material) return false;
    if (term.trim()) {
      return matches(
        [product.name, product.material, product.materialDetail, product.summary],
        term.trim(),
      );
    }
    return true;
  });

  const filtered = Boolean(term.trim() || categoria || material);

  return (
    <>
      <SiteNav />

      <main className="plaster min-h-dvh">
        <div className="mx-auto max-w-[92rem] px-6 py-20 md:py-28 lg:pl-24">
          <p className="text-xs tracking-[0.2em] text-ultramarine uppercase">
            Verano 2026
          </p>
          <h1 className="mt-5 max-w-[12ch] font-display text-4xl leading-[0.98] tracking-tighter md:text-6xl">
            Doce piezas
          </h1>
          <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-ink/70">
            Todo lo que hacemos para el verano, en cinco materiales. Nada más.
          </p>

          {/* Filter bar: hairline rules and sharp chips, like the rest of the
              page. Every control is a real link, so it works before hydration. */}
          <div className="mt-14 border-t border-ink/20 pt-8">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex flex-col gap-5">
                <FilterRow
                  label="Tipo"
                  options={CATEGORIES}
                  active={categoria}
                  paramKey="categoria"
                />
                <FilterRow
                  label="Material"
                  options={MATERIALS}
                  active={material}
                  paramKey="material"
                />
              </div>

              <div className="lg:w-72">
                <label
                  htmlFor="buscar"
                  className="block text-[0.7rem] tracking-[0.14em] text-ink/50 uppercase"
                >
                  Buscar
                </label>
                <input
                  id="buscar"
                  type="search"
                  value={term}
                  onChange={(event) => setTerm(event.target.value)}
                  placeholder="Lino, sombrero, 68"
                  className="mt-3 w-full border-b border-ink/30 bg-transparent pb-2 text-base transition-colors placeholder:text-ink/35 focus:border-ultramarine focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4 border-t border-ink/15 pt-5">
              <p className="text-sm tabular-nums text-ink/55">
                {results.length}{" "}
                {results.length === 1 ? "pieza" : "piezas"}
              </p>
              {filtered ? (
                <Link
                  to="/tienda"
                  search={{}}
                  onClick={() => setTerm("")}
                  className="text-xs tracking-[0.14em] text-ultramarine uppercase transition-opacity hover:opacity-60"
                >
                  Quitar filtros
                </Link>
              ) : null}
            </div>
          </div>

          {results.length > 0 ? (
            <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          ) : (
            <EmptyState onClear={() => setTerm("")} />
          )}
        </div>
      </main>

      <SiteFooter />
    </>
  );
}

function FilterRow<T extends string>({
  label,
  options,
  active,
  paramKey,
}: {
  label: string;
  options: readonly T[];
  active: T | undefined;
  paramKey: "categoria" | "material";
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <span className="w-20 shrink-0 text-[0.7rem] tracking-[0.14em] text-ink/50 uppercase">
        {label}
      </span>
      {options.map((option) => {
        const on = active === option;
        return (
          <Link
            key={option}
            to="/tienda"
            // Clicking the active chip clears it, so each chip is its own toggle
            // rather than needing a separate reset per row.
            search={(prev) => ({ ...prev, [paramKey]: on ? undefined : option })}
            className={`border px-4 py-2 text-xs tracking-[0.1em] uppercase transition-colors duration-300 ${
              on
                ? "border-ultramarine bg-ultramarine text-chalk-lit"
                : "border-ink/25 text-ink/70 hover:border-ink hover:text-ink"
            }`}
          >
            {option}
          </Link>
        );
      })}
    </div>
  );
}

// A composed empty state, not a bare line of text: the gnomon glyph from the
// site's own icon set, the reason, and the way out.
function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="mt-14 border border-ink/15 bg-chalk-lit px-6 py-20 text-center">
      <img
        src="/assets/icon-gnomon.webp"
        alt=""
        width={40}
        height={40}
        className="mx-auto h-10 w-10 opacity-60"
      />
      <p className="mt-6 font-display text-2xl tracking-tight">
        Nada a esta hora
      </p>
      <p className="mx-auto mt-3 max-w-[44ch] text-sm leading-relaxed text-ink/60">
        Ninguna pieza coincide con esa combinación. Prueba con menos filtros o
        con otro material.
      </p>
      <Link
        to="/tienda"
        search={{}}
        onClick={onClear}
        className="mt-8 inline-block border-b border-ink pb-1 text-xs tracking-[0.14em] uppercase transition-colors hover:border-ultramarine hover:text-ultramarine"
      >
        Quitar filtros
      </Link>
    </div>
  );
}
