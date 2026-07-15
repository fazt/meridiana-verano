// Hero secondary garment. A viewfinder from the garment catalog, re-expressed
// as the hour marks cut into a dial: four hairline brackets sit slack around the
// label and close onto it on hover, the way a sight settles on a reading.
//
// Deliberately NOT the drawing underline. That garment is rationed to one per
// page and CtaFramed spends the allowance (design-brief.md).

export function CtaBracket({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      className="group/bracket relative inline-flex items-center px-5 py-3 text-sm tracking-[0.14em] uppercase transition-colors duration-300 hover:text-ultramarine active:translate-y-[1px]"
    >
      {/* top-left and bottom-right brackets, drawn as two hairlines each */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 h-3 w-3 border-t border-l border-ink/45 transition-[transform,border-color] duration-300 ease-out group-hover/bracket:translate-x-1 group-hover/bracket:translate-y-1 group-hover/bracket:border-ultramarine"
      />
      <span
        aria-hidden="true"
        className="absolute right-0 bottom-0 h-3 w-3 border-r border-b border-ink/45 transition-[transform,border-color] duration-300 ease-out group-hover/bracket:-translate-x-1 group-hover/bracket:-translate-y-1 group-hover/bracket:border-ultramarine"
      />
      {children}
    </a>
  );
}
