// Lookbook garment. A framed block sitting on the image itself, riding a solid
// ink scrim so the chalk label clears WCAG AA against any frame behind it. One
// of six distinct CTA garments (design-brief.md).

export function CtaFramed({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      className="group/framed absolute right-0 bottom-0 left-0 flex items-center justify-between gap-4 bg-ink/85 px-5 py-4 text-[0.7rem] tracking-[0.14em] text-chalk-lit uppercase transition-colors duration-300 hover:bg-ultramarine active:translate-y-[1px]"
    >
      <span className="border border-chalk-lit/40 px-3 py-1.5 transition-colors duration-300 group-hover/framed:border-chalk-lit">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="h-px w-8 origin-right scale-x-50 bg-chalk-lit transition-transform duration-300 ease-out group-hover/framed:scale-x-100"
      />
    </a>
  );
}
