import { Link } from "@tanstack/react-router";

// Lookbook garment. A framed block sitting on the image itself, riding a solid
// ink scrim so the chalk label clears WCAG AA against any frame behind it.
//
// This spends the page's single allowance from the rationed trio (drawing
// underline, hover flood-fill, framed block), because board 4 draws this garment
// literally. Every other CTA on the site is picked from outside that trio.

export function CtaFramed({ to, children }: { to: string; children: string }) {
  return (
    <Link
      to={to}
      className="group/framed absolute right-0 bottom-0 left-0 flex items-center justify-between gap-4 bg-ink/85 px-5 py-4 text-[0.7rem] tracking-[0.14em] text-chalk-lit uppercase transition-colors duration-300 hover:bg-ultramarine active:translate-y-[1px]"
    >
      <span className="border border-chalk-lit/40 px-3 py-1.5 transition-colors duration-300 group-hover/framed:border-chalk-lit">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="h-px w-8 origin-right scale-x-50 bg-chalk-lit transition-transform duration-300 ease-out group-hover/framed:scale-x-100"
      />
    </Link>
  );
}
