import type { ReactNode } from "react";

// Product page garment. A stamp: pressing it imprints rather than fills. On
// :active the label sinks, skews a hair, and the surface takes an inset shadow,
// the way a seal presses into wet plaster. From the garment catalog's
// "stamp/press: :active physically imprints (skew + texture shift)".
//
// Not the flood-fill and not the framed block: both are rationed and CtaFramed
// already spends the page's one allowance (design-brief.md).

export function CtaStamp({
  children,
  disabled,
  onClick,
}: {
  children: ReactNode;
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="submit"
      disabled={disabled}
      onClick={onClick}
      className="group/stamp w-full border border-ink bg-ink px-8 py-4 text-sm tracking-[0.14em] text-chalk-lit uppercase transition-[transform,box-shadow,background-color] duration-150 ease-out hover:bg-ultramarine hover:border-ultramarine active:translate-y-[2px] active:skew-x-[-0.6deg] active:shadow-[inset_0_3px_10px_rgba(16,20,38,0.55)] disabled:opacity-55 sm:w-auto"
    >
      {children}
    </button>
  );
}
