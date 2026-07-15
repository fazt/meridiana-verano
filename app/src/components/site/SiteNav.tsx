import { CtaTick } from "./cta/CtaTick";

// Single-line nav, 72px tall at desktop, per the craft floor's ≤80px rule.
// The anchors are plain navigation; the one CTA garment here is CtaTick.
//
// Mark only, no wordmark: the hero states the brand name on the wall directly
// below, and stacking the same word twice down the same column reads as a
// mistake rather than as identity.
export function SiteNav() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <nav className="mx-auto flex h-[72px] max-w-[92rem] items-center justify-between gap-8 px-6 lg:pl-24">
        <a href="#top" className="flex items-center gap-3">
          <img
            src="/assets/logo-mark.webp"
            alt="Meridiana, ir al inicio"
            width={22}
            height={22}
            className="h-6 w-auto"
          />
        </a>

        <div className="hidden items-center gap-9 text-xs tracking-[0.14em] uppercase md:flex">
          <a href="#coleccion" className="transition-colors hover:text-ultramarine">
            Colección
          </a>
          <a href="#materiales" className="transition-colors hover:text-ultramarine">
            Materiales
          </a>
          <a href="#lookbook" className="transition-colors hover:text-ultramarine">
            Lookbook
          </a>
        </div>

        <div className="hidden md:block">
          <CtaTick href="#coleccion">Ver la colección</CtaTick>
        </div>
      </nav>
    </header>
  );
}
