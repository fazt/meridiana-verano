import { Link } from "@tanstack/react-router";

// Hero primary garment. A solid ultramarine slab with a band of light sweeping
// across it on hover, the way noon crosses a wall. One of the brief's distinct
// CTA garments.

export function CtaSlab({ to, children }: { to: string; children: string }) {
  return (
    <Link
      to={to}
      className="group relative inline-flex items-center overflow-hidden bg-ultramarine px-8 py-4 text-sm tracking-[0.14em] text-chalk-lit uppercase transition-colors duration-300 hover:bg-ultramarine-deep active:translate-y-[1px]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-chalk-lit/20 transition-transform duration-700 ease-out group-hover:translate-x-[400%]"
      />
      <span className="relative">{children}</span>
    </Link>
  );
}
