import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { SiteNav } from "../components/site/SiteNav";
import { SiteFooter } from "../components/site/SiteFooter";
import { ProductCard } from "../components/site/ProductCard";
import { ProductBuy } from "../components/site/ProductBuy";
import { getProduct, listRelated } from "../lib/api/catalog.functions";

// Social scrapers cannot resolve a root-relative og:image, so a real per-product
// card needs the origin spelled out. head() runs without the request, so the
// origin cannot be derived here and has to be stated.
//
// COUPLING: this is the site's own production hostname. Renaming the subdomain
// breaks every product page's social card until this line follows it.
const SITE_URL = "https://meridiana-verano.higgsfield.app";

export const Route = createFileRoute("/tienda/$slug")({
  // An unpublished or deleted piece is a 404, not a blank page: getProduct only
  // returns published rows, and RLS would refuse the rest anyway.
  loader: async ({ params }) => {
    const product = await getProduct({ data: { slug: params.slug } });
    if (!product) throw notFound();
    const related = await listRelated({
      data: { category: product.category, exclude: product.slug },
    });
    return { product, related };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { product } = loaderData;
    const title = `${product.name} | Meridiana`;
    const image = `${SITE_URL}${product.image}`;
    return {
      meta: [
        { title },
        { name: "description", content: product.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: product.summary },
        { property: "og:image", content: image },
        { name: "twitter:image", content: image },
      ],
    };
  },
  component: ProductoPage,
  notFoundComponent: ProductoNotFound,
});

function ProductoPage() {
  const { product, related } = Route.useLoaderData();

  return (
    <>
      <SiteNav />

      <main>
        <div className="mx-auto max-w-[92rem] px-6 py-12 md:py-16 lg:pl-24">
          <nav aria-label="Migas de pan" className="text-xs tracking-[0.14em] uppercase">
            <Link
              to="/tienda"
              search={{}}
              className="text-ink/50 transition-colors hover:text-ultramarine"
            >
              La colección
            </Link>
            <span aria-hidden="true" className="px-3 text-ink/30">
              /
            </span>
            <span className="text-ink/80">{product.name}</span>
          </nav>

          <div className="mt-10 grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-12">
            {/* the piece, then the proof of it */}
            <div className="flex flex-col gap-4 lg:col-span-7">
              <img
                src={product.image}
                alt={product.alt}
                fetchPriority="high"
                decoding="async"
                className="aspect-3/4 w-full object-cover"
              />
              <img
                src={product.detailImage}
                alt={product.detailAlt}
                loading="lazy"
                decoding="async"
                className="aspect-3/4 w-full object-cover"
              />
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-12">
                <div className="flex items-center gap-4">
                  <span className="text-xs tabular-nums text-ultramarine">
                    {product.ref}
                  </span>
                  <span aria-hidden="true" className="h-px flex-1 bg-ink/20" />
                  <span className="text-xs tabular-nums text-ink/45">
                    {product.hour}
                  </span>
                </div>

                <h1 className="mt-6 font-display text-4xl leading-[1] tracking-tighter md:text-5xl">
                  {product.name}
                </h1>

                <div className="mt-5 flex items-baseline gap-5">
                  <p className="text-lg tabular-nums">{product.price} €</p>
                  <p className="text-sm text-ink/55">{product.materialDetail}</p>
                </div>

                <p className="mt-8 max-w-[52ch] text-base leading-relaxed text-ink/75">
                  {product.body[0]}
                </p>
                <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink/75">
                  {product.body[1]}
                </p>

                <ProductBuy product={product} />

                <dl className="mt-10 divide-y divide-ink/15 border-t border-ink/15 text-sm">
                  <div className="flex gap-6 py-4">
                    <dt className="w-28 shrink-0 text-[0.7rem] tracking-[0.14em] text-ink/50 uppercase">
                      Material
                    </dt>
                    <dd className="text-ink/70">{product.materialDetail}</dd>
                  </div>
                  <div className="flex gap-6 py-4">
                    <dt className="w-28 shrink-0 text-[0.7rem] tracking-[0.14em] text-ink/50 uppercase">
                      Cuidados
                    </dt>
                    <dd className="text-ink/70">{product.care.join(". ")}.</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="plaster rule-t mt-8 py-20 md:py-24">
            <div className="mx-auto max-w-[92rem] px-6 lg:pl-24">
              <h2 className="font-display text-2xl tracking-tight md:text-3xl">
                También en {product.category.toLowerCase()}
              </h2>
              <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <ProductCard key={item.slug} product={item} />
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>

      <SiteFooter />
    </>
  );
}

function ProductoNotFound() {
  return (
    <>
      <SiteNav />
      <main className="flex min-h-[60dvh] flex-col items-center justify-center px-6 text-center">
        <img
          src="/assets/icon-gnomon.webp"
          alt=""
          width={40}
          height={40}
          className="h-10 w-10 opacity-60"
        />
        <h1 className="mt-6 font-display text-3xl tracking-tight">
          Esa pieza no está
        </h1>
        <p className="mt-3 max-w-[44ch] text-base leading-relaxed text-ink/60">
          Puede que la hayamos retirado o que el enlace esté mal escrito.
        </p>
        <Link
          to="/tienda"
          search={{}}
          className="mt-8 border-b border-ink pb-1 text-sm tracking-[0.14em] uppercase transition-colors hover:border-ultramarine hover:text-ultramarine"
        >
          Ver la colección
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
