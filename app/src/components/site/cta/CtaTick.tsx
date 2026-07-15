import { Link } from "@tanstack/react-router";

// Nav garment. Compact text carrying a gnomon tick that casts a shadow when the
// sun catches it on hover. One of the brief's distinct CTA garments.

export function CtaTick({ to, children }: { to: string; children: string }) {
  return (
    <Link
      to={to}
      className="group relative inline-flex items-center gap-2.5 text-xs tracking-[0.14em] uppercase transition-colors duration-300 hover:text-ultramarine active:translate-y-[1px]"
    >
      <span className="relative inline-block h-3 w-px bg-ink transition-colors duration-300 group-hover:bg-ultramarine">
        {/* the tick's cast shadow, thrown as the sun swings past */}
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-px w-3 origin-left scale-x-0 bg-ultramarine/35 transition-transform duration-300 ease-out group-hover:scale-x-100"
          style={{ transform: "rotate(-32deg)", transformOrigin: "left bottom" }}
        />
      </span>
      {children}
    </Link>
  );
}
