import { Link } from "@tanstack/react-router";
import { CtaTick } from "./cta/CtaTick";

// Single-line nav, 72px tall at desktop, per the craft floor's ≤80px rule.
// The anchors are plain navigation; the one CTA garment here is CtaTick.
//
// Two variants, one component, so the nav can never drift between pages:
//
// - `overlay` (home): sits over the hero image, mark only. The hero states the
//   brand name on the wall right below it, and stacking the same word twice down
//   one column reads as a mistake rather than as identity.
// - default (every other page): in flow, ruled off, and carrying the wordmark,
//   because there is no hero signage on those pages to carry it instead.
export function SiteNav({ overlay = false }: { overlay?: boolean }) {
  return (
    <header
      className={
        overlay
          ? "absolute inset-x-0 top-0 z-30"
          : "relative z-30 border-b border-ink/15 bg-chalk"
      }
    >
      <nav className="mx-auto flex h-[72px] max-w-[92rem] items-center justify-between gap-8 px-6 lg:pl-24">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/assets/logo-mark.webp"
            alt={overlay ? "Meridiana, ir al inicio" : ""}
            width={22}
            height={22}
            className="h-6 w-auto"
          />
          {overlay ? null : (
            <span className="font-display text-lg tracking-[0.18em] uppercase">
              Meridiana
            </span>
          )}
        </Link>

        <div className="hidden items-center gap-9 text-xs tracking-[0.14em] uppercase md:flex">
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
        </div>

        <div className="hidden md:block">
          <CtaTick to="/tienda">Ver la colección</CtaTick>
        </div>
      </nav>
    </header>
  );
}
