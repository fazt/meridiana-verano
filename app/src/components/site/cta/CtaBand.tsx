import { Link } from "@tanstack/react-router";

// Home collection garment. A full-width band whose whole strip shifts grade on
// hover, the way a wall does when the sun leaves it: chalk goes to ultramarine
// in one move rather than a button filling in. From the garment catalog's
// "row/band CTA where the entire strip shears or shifts grade on hover".
//
// Deliberately not the framed block or the flood-fill: those are rationed and
// CtaFramed already spends the page's one allowance (design-brief.md).

export function CtaBand({ to, count }: { to: string; count: number }) {
  return (
    <Link
      to={to}
      className="group/band mt-16 flex items-center justify-between gap-6 border-y border-ink/20 py-7 transition-colors duration-500 ease-out hover:border-ultramarine hover:bg-ultramarine active:translate-y-[1px]"
    >
      <span className="font-display text-xl tracking-tight transition-colors duration-500 group-hover/band:text-chalk-lit md:text-2xl">
        Ver la colección
      </span>
      <span className="flex items-center gap-6">
        <span className="text-sm tabular-nums text-ink/50 transition-colors duration-500 group-hover/band:text-chalk-lit/70">
          {count} piezas
        </span>
        <span
          aria-hidden="true"
          className="h-px w-10 bg-ink/40 transition-[transform,background-color] duration-500 ease-out group-hover/band:w-10 group-hover/band:translate-x-2 group-hover/band:bg-chalk-lit"
        />
      </span>
    </Link>
  );
}
