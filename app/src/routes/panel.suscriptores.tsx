import { createFileRoute, Link, redirect } from "@tanstack/react-router";

import { SiteNav } from "../components/site/SiteNav";
import { adminListSubscribers } from "../lib/api/admin.functions";

export const Route = createFileRoute("/panel/suscriptores")({
  beforeLoad: ({ context }) => {
    if (!context.user) throw redirect({ to: "/cuenta/entrar" });
    if (!context.user.isAdmin) throw redirect({ to: "/tienda", search: {} });
  },
  loader: () => adminListSubscribers(),
  head: () => ({
    meta: [
      { title: "Suscriptores | Meridiana" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Suscriptores,
});

function Suscriptores() {
  const subscribers = Route.useLoaderData();

  return (
    <>
      <SiteNav />

      <main className="min-h-dvh">
        <div className="mx-auto max-w-[92rem] px-6 py-14 lg:pl-24">
          <nav aria-label="Migas de pan" className="text-xs tracking-[0.14em] uppercase">
            <Link
              to="/panel"
              className="text-ink/50 transition-colors hover:text-ultramarine"
            >
              Panel
            </Link>
            <span aria-hidden="true" className="px-3 text-ink/30">
              /
            </span>
            <span className="text-ink/80">Suscriptores</span>
          </nav>

          <h1 className="mt-8 font-display text-4xl leading-[1] tracking-tighter md:text-5xl">
            Suscriptores
          </h1>
          <p className="mt-4 text-base text-ink/60">
            {subscribers.length}{" "}
            {subscribers.length === 1 ? "dirección" : "direcciones"} en la lista
            del mediodía.
          </p>

          {subscribers.length === 0 ? (
            <div className="mt-12 border border-ink/15 bg-chalk-lit px-6 py-20 text-center">
              <img
                src="/assets/icon-envio.webp"
                alt=""
                width={40}
                height={40}
                className="mx-auto h-10 w-10 opacity-60"
              />
              <p className="mt-6 font-display text-2xl tracking-tight">
                Todavía nadie
              </p>
              <p className="mx-auto mt-3 max-w-[44ch] text-sm leading-relaxed text-ink/60">
                Cuando alguien se apunte desde la portada, aparecerá aquí.
              </p>
            </div>
          ) : (
            <div className="mt-12 border-t border-ink/15">
              {subscribers.map((row) => (
                <div
                  key={row.id}
                  className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-4"
                >
                  <span className="text-sm">{row.email}</span>
                  <span className="shrink-0 text-xs tabular-nums text-ink/45">
                    {new Date(row.created_at).toLocaleDateString("es-ES", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
