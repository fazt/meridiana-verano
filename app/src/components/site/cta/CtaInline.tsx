import { useState, type FormEvent } from "react";
import { subscribe } from "../../../lib/api/catalog.functions";

// Newsletter garment. The submit lives inside the field itself, chalk on
// ultramarine, divided by a hairline rather than sitting apart as its own
// button. One of six distinct CTA garments (design-brief.md).
//
// This one is real now: the address is written to newsletter_subscribers. RLS
// lets anyone insert and nobody but an admin read the list back, so the public
// key cannot be turned into an email dump.

type Status = "idle" | "sending" | "sent" | "error";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function CtaInline() {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!EMAIL.test(value.trim())) {
      setMessage("Ese correo no parece válido. Revísalo y vuelve a intentarlo.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      await subscribe({ data: { email: value.trim() } });
      setStatus("sent");
    } catch {
      setMessage("No se pudo guardar. Inténtalo de nuevo en un momento.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="mx-auto mt-10 max-w-xl border border-chalk-lit/40 px-6 py-8 text-center">
        <p className="font-display text-2xl tracking-tight text-chalk-lit">
          Apuntado a las 12:00
        </p>
        <p className="mt-3 text-sm leading-relaxed text-chalk-lit/70">
          Ya estás en la lista. La primera carta sale el próximo mediodía.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mx-auto mt-10 max-w-xl">
      <label
        htmlFor="correo"
        className="block text-left text-[0.7rem] tracking-[0.14em] text-chalk-lit/70 uppercase"
      >
        Tu correo
      </label>

      <div className="mt-3 flex items-stretch border border-chalk-lit/50 transition-colors duration-300 focus-within:border-chalk-lit">
        <input
          id="correo"
          type="email"
          name="correo"
          value={value}
          autoComplete="email"
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? "correo-error" : undefined}
          onChange={(event) => {
            setValue(event.target.value);
            if (status === "error") setStatus("idle");
          }}
          className="min-w-0 flex-1 bg-transparent px-5 py-4 text-base text-chalk-lit placeholder:text-chalk-lit/45 focus:outline-none"
          placeholder="nombre@correo.com"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="border-l border-chalk-lit/50 px-6 text-xs tracking-[0.14em] text-chalk-lit uppercase transition-colors duration-300 hover:bg-chalk-lit hover:text-ultramarine-deep active:scale-[0.98] disabled:opacity-60"
        >
          {status === "sending" ? "Enviando" : "Suscribirme"}
        </button>
      </div>

      {status === "error" ? (
        <p id="correo-error" className="mt-3 text-left text-sm text-chalk-lit">
          {message}
        </p>
      ) : null}
    </form>
  );
}
