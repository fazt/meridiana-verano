import { useState, type FormEvent } from "react";
import { CtaStamp } from "./cta/CtaStamp";
import type { Product } from "./data";

// The size selector and its stamp. UI-only, as scoped: it runs the real cycle
// (pick a size, get an inline error if you skip it, press, get an answer) but
// there is no cart behind it, so the answer says exactly that instead of
// pretending something was added.
export function ProductBuy({ product }: { product: Product }) {
  const single = product.sizes.length === 1;
  const [size, setSize] = useState<string | null>(single ? product.sizes[0] : null);
  const [error, setError] = useState(false);
  const [pressed, setPressed] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!size) {
      setError(true);
      return;
    }
    setPressed(true);
  }

  return (
    <form onSubmit={onSubmit} className="mt-10 border-t border-ink/20 pt-8">
      {single ? null : (
        <fieldset>
          <legend className="text-[0.7rem] tracking-[0.14em] text-ink/50 uppercase">
            Talla
          </legend>
          <div className="mt-4 flex flex-wrap gap-3">
            {product.sizes.map((option) => {
              const on = size === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setSize(option);
                    setError(false);
                    setPressed(false);
                  }}
                  className={`border px-4 py-2 text-xs tabular-nums tracking-[0.1em] uppercase transition-colors duration-300 ${
                    on
                      ? "border-ultramarine bg-ultramarine text-chalk-lit"
                      : "border-ink/25 text-ink/70 hover:border-ink hover:text-ink"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
          {error ? (
            <p className="mt-4 text-sm text-ultramarine">
              Elige una talla antes de continuar.
            </p>
          ) : null}
        </fieldset>
      )}

      <div className="mt-8">
        <CtaStamp>Añadir a la bolsa</CtaStamp>
      </div>

      {pressed ? (
        <p className="mt-5 max-w-[46ch] text-sm leading-relaxed text-ink/60">
          La tienda todavía no está conectada, así que no se ha guardado nada.
          Esto es la ficha de producto, no la caja.
        </p>
      ) : null}
    </form>
  );
}
