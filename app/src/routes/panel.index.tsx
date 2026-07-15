import { createFileRoute, Link, redirect } from "@tanstack/react-router";

import { SiteNav } from "../components/site/SiteNav";
import { adminListProducts, adminStats } from "../lib/api/admin.functions";
import { PanelProductRow } from "../components/site/panel/PanelProductRow";

// The admin panel. Guarded three deep, on purpose:
//
// 1. beforeLoad redirects a non-admin away before any panel code runs;
// 2. every server function calls requireAdmin();
// 3. RLS refuses the write in Postgres against the caller's own JWT.
//
// (1) is courtesy and (2) is hygiene. (3) is the one that actually holds if
// either of the others has a bug, which is why the panel does not hold a
// service-role key that could bypass it.
export const Route = createFileRoute("/panel/")({
  beforeLoad: ({ context }) => {
    if (!context.user) throw redirect({ to: "/cuenta/entrar" });
    if (!context.user.isAdmin) throw redirect({ to: "/tienda", search: {} });
  },
  loader: async () => {
    const [stats, products] = await Promise.all([adminStats(), adminListProducts()]);
    return { stats, products };
  },
  head: () => ({
    meta: [
      { title: "Panel | Meridiana" },
      // The panel is not for search engines, and there is nothing here a
      // crawler could reach anyway.
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Panel,
});

function Panel() {
  const { stats, products } = Route.useLoaderData();
  const { user } = Route.useRouteContext();

  return (
    <>
      <SiteNav />

      <main className="min-h-dvh">
        <div className="mx-auto max-w-[92rem] px-6 py-14 lg:pl-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs tracking-[0.2em] text-ultramarine uppercase">
                Interno
              </p>
              <h1 className="mt-4 font-display text-4xl leading-[1] tracking-tighter md:text-5xl">
                Panel
              </h1>
              <p className="mt-4 text-base text-ink/60">
                {user?.nombre || user?.email}. Lo que edites aquí sale en el
                sitio al recargar.
              </p>
            </div>
            <Link
              to="/panel/suscriptores"
              className="border-b border-ink pb-1 text-xs tracking-[0.14em] uppercase transition-colors hover:border-ultramarine hover:text-ultramarine"
            >
              Ver suscriptores
            </Link>
          </div>

          {/* Counts as a ruled strip, not a row of dashboard cards. */}
          <dl className="mt-12 grid grid-cols-2 border-y border-ink/15 md:grid-cols-4">
            <Stat label="Piezas" value={stats.products} />
            <Stat label="Publicadas" value={stats.published} />
            <Stat label="Ocultas" value={stats.hidden} accent={stats.hidden > 0} />
            <Stat label="Suscriptores" value={stats.subscribers} />
          </dl>

          <div className="mt-14">
            <h2 className="font-display text-2xl tracking-tight">Catálogo</h2>
            <p className="mt-2 text-sm text-ink/55">
              Doce piezas. Despliega una para editarla.
            </p>

            <div className="mt-8 border-t border-ink/15">
              {products.map((product) => (
                <PanelProductRow key={product.slug} product={product} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent?: boolean;
}) {
  return (
    <div className="border-ink/15 px-6 py-8 first:pl-0 md:border-r md:last:border-r-0">
      <dt className="text-[0.7rem] tracking-[0.14em] text-ink/50 uppercase">
        {label}
      </dt>
      <dd
        className={`mt-3 font-display text-4xl tabular-nums tracking-tighter ${
          accent ? "text-ultramarine" : ""
        }`}
      >
        {value}
      </dd>
    </div>
  );
}
