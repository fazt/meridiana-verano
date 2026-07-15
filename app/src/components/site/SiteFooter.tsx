import { Link } from "@tanstack/react-router";

// Ruled footer. Carries the remaining three glyphs from the generated icon set
// as a service strip: hairline rows, not cards.

const SERVICES = [
  {
    icon: "/assets/icon-envio.webp",
    title: "Envío en 48 h",
    body: "Península y Baleares. Gratis a partir de 90 €.",
  },
  {
    icon: "/assets/icon-devolucion.webp",
    title: "30 días para devolver",
    body: "Sin explicaciones. Recogemos en tu portal.",
  },
  {
    icon: "/assets/icon-medida.webp",
    title: "Guía de tallas",
    body: "Medidas reales de cada prenda, en centímetros.",
  },
];

export function SiteFooter() {
  return (
    <footer className="rule-t">
      <div className="mx-auto max-w-[92rem] px-6 lg:pl-24">
        <div className="grid grid-cols-1 divide-y divide-ink/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          {SERVICES.map((service) => (
            <div key={service.title} className="flex gap-5 py-8 md:px-8 md:first:pl-0">
              <img
                src={service.icon}
                alt=""
                width={26}
                height={26}
                loading="lazy"
                className="mt-0.5 h-6 w-6 shrink-0"
              />
              <div>
                <p className="font-display text-base tracking-tight">
                  {service.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink/55">
                  {service.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-8 border-t border-ink/15 py-12 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/assets/logo-mark.webp"
                alt=""
                width={20}
                height={20}
                loading="lazy"
                className="h-5 w-auto"
                aria-hidden="true"
              />
              <span className="font-display text-base tracking-[0.18em] uppercase">
                Meridiana
              </span>
            </div>
            <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-ink/55">
              Ropa de verano medida por la sombra que proyecta.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-xs tracking-[0.14em] uppercase">
            <Link
              to="/tienda"
              search={{}}
              className="transition-colors hover:text-ultramarine"
            >
              Colección
            </Link>
            <Link
              to="/"
              hash="materiales"
              className="transition-colors hover:text-ultramarine"
            >
              Materiales
            </Link>
            <Link
              to="/"
              hash="lookbook"
              className="transition-colors hover:text-ultramarine"
            >
              Lookbook
            </Link>
            <Link
              to="/"
              hash="newsletter"
              className="transition-colors hover:text-ultramarine"
            >
              Newsletter
            </Link>
            <Link
              to="/cuenta/entrar"
              className="transition-colors hover:text-ultramarine"
            >
              Entrar
            </Link>
            <Link
              to="/cuenta/registro"
              className="transition-colors hover:text-ultramarine"
            >
              Crear cuenta
            </Link>
          </nav>
        </div>

        <p className="border-t border-ink/15 py-8 text-xs tabular-nums text-ink/40">
          © 2026 Meridiana. Marca ficticia, creada como demostración de diseño.
        </p>
      </div>
    </footer>
  );
}
