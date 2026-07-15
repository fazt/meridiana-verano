// Account garment. The label sits left; an hour readout sits right and rolls
// forward to 12:00 on hover, because crossing into your account is crossing the
// meridian. From the garment catalog's "mono readout that decodes on hover",
// re-expressed as the dial.
//
// The roll is a clipped translate on two stacked spans, not a per-frame state
// update: nothing here re-renders to animate.
//
// Not the flood-fill and not the framed block: both are rationed, and CtaFramed
// already spends the site's single allowance (design-brief.md).

export function CtaMeridian({
  children,
  from,
  disabled,
}: {
  children: string;
  from: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="group/mer flex w-full items-center justify-between border border-ink bg-chalk-lit px-6 py-4 transition-colors duration-300 hover:border-ultramarine hover:bg-ultramarine active:translate-y-[1px] disabled:opacity-55"
    >
      <span className="text-sm tracking-[0.14em] uppercase transition-colors duration-300 group-hover/mer:text-chalk-lit">
        {children}
      </span>
      <span aria-hidden="true" className="block h-4 w-11 overflow-hidden text-right">
        <span className="block transition-transform duration-500 ease-out group-hover/mer:-translate-y-4">
          <span className="block h-4 text-xs leading-4 tabular-nums text-ink/45">
            {from}
          </span>
          <span className="block h-4 text-xs leading-4 tabular-nums text-chalk-lit">
            12:00
          </span>
        </span>
      </span>
    </button>
  );
}
