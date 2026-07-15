import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

// Account gate for Meridiana. Same chalk / ultramarine / hairline language as
// the rest of the site. UI-only: validates and runs the idle → sending → done
// cycle client-side; nothing is stored or sent.

type Mode = "entrar" | "registro";
type Status = "idle" | "sending" | "done" | "error";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const COPY: Record<
  Mode,
  {
    hour: string;
    title: string;
    lead: string;
    submit: string;
    doneTitle: string;
    doneBody: string;
    switchHint: string;
    switchLabel: string;
    switchTo: "/cuenta/entrar" | "/cuenta/registro";
  }
> = {
  entrar: {
    hour: "11:58",
    title: "Entrar",
    lead: "Accede a tu cuenta para seguir pedidos y listas guardadas.",
    submit: "Entrar",
    doneTitle: "Sesión lista",
    doneBody:
      "Esto es solo la vista. Cuando la cuenta esté conectada, entrarás desde aquí.",
    switchHint: "¿Aún no tienes cuenta?",
    switchLabel: "Crear una",
    switchTo: "/cuenta/registro",
  },
  registro: {
    hour: "12:02",
    title: "Crear cuenta",
    lead: "Una cuenta para guardar tallas, pedidos y la carta del mediodía.",
    submit: "Crear cuenta",
    doneTitle: "Cuenta apuntada",
    doneBody:
      "Esto es solo la vista. Cuando esté conectada, tu cuenta se abrirá desde aquí.",
    switchHint: "¿Ya tienes cuenta?",
    switchLabel: "Entrar",
    switchTo: "/cuenta/entrar",
  },
};

function Field({
  id,
  label,
  type,
  value,
  autoComplete,
  invalid,
  errorId,
  onChange,
}: {
  id: string;
  label: string;
  type: "email" | "password" | "text";
  value: string;
  autoComplete: string;
  invalid?: boolean;
  errorId?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-[0.7rem] tracking-[0.14em] text-ink/55 uppercase"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        name={id}
        value={value}
        autoComplete={autoComplete}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full border border-ink/20 bg-chalk-lit px-4 py-3.5 text-base text-ink placeholder:text-ink/35 transition-colors duration-300 focus:border-ultramarine focus:outline-none"
      />
    </div>
  );
}

export function AuthPanel({ mode }: { mode: Mode }) {
  const copy = COPY[mode];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!EMAIL.test(email.trim())) {
      setStatus("error");
      setMessage("Ese correo no parece válido. Revísalo y vuelve a intentarlo.");
      return;
    }
    if (password.length < 8) {
      setStatus("error");
      setMessage("La contraseña necesita al menos 8 caracteres.");
      return;
    }
    if (mode === "registro") {
      if (name.trim().length < 2) {
        setStatus("error");
        setMessage("Escribe tu nombre para continuar.");
        return;
      }
      if (password !== confirm) {
        setStatus("error");
        setMessage("Las contraseñas no coinciden.");
        return;
      }
    }

    setStatus("sending");
    setMessage("");
    window.setTimeout(() => setStatus("done"), 700);
  }

  return (
    <section className="plaster relative overflow-hidden">
      {/* gnomon tick — the same instrument mark the rest of the site uses */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute top-0 left-[12%] hidden h-full w-px bg-ink/10 md:block" />
        <span className="absolute top-16 left-[12%] hidden -translate-x-1/2 font-body text-[0.65rem] tracking-[0.2em] text-ink/35 tabular-nums uppercase md:block">
          {copy.hour}
        </span>
      </div>

      <div className="relative mx-auto grid max-w-[92rem] gap-12 px-6 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start lg:gap-20 lg:pl-24">
        <header className="max-w-xl">
          <p className="text-[0.7rem] tracking-[0.18em] text-ultramarine uppercase">
            Cuenta
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[0.98] tracking-tighter md:text-6xl">
            {copy.title}
          </h1>
          <p className="mt-5 max-w-[40ch] text-base leading-relaxed text-ink/60">
            {copy.lead}
          </p>
        </header>

        <div className="border border-ink/15 bg-chalk-lit/80 p-6 md:p-8">
          {status === "done" ? (
            <div className="py-4 text-center">
              <p className="font-display text-2xl tracking-tight">{copy.doneTitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">
                {copy.doneBody}
              </p>
              <Link
                to="/tienda"
                search={{}}
                className="mt-8 inline-flex items-center bg-ultramarine px-8 py-4 text-sm tracking-[0.14em] text-chalk-lit uppercase transition-colors duration-300 hover:bg-ultramarine-deep active:translate-y-[1px]"
              >
                Ver la colección
              </Link>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              {mode === "registro" ? (
                <Field
                  id="nombre"
                  label="Nombre"
                  type="text"
                  value={name}
                  autoComplete="name"
                  onChange={(value) => {
                    setName(value);
                    if (status === "error") setStatus("idle");
                  }}
                />
              ) : null}

              <Field
                id="correo"
                label="Correo"
                type="email"
                value={email}
                autoComplete="email"
                invalid={status === "error"}
                errorId="auth-error"
                onChange={(value) => {
                  setEmail(value);
                  if (status === "error") setStatus("idle");
                }}
              />

              <Field
                id="contrasena"
                label="Contraseña"
                type="password"
                value={password}
                autoComplete={
                  mode === "entrar" ? "current-password" : "new-password"
                }
                invalid={status === "error"}
                errorId="auth-error"
                onChange={(value) => {
                  setPassword(value);
                  if (status === "error") setStatus("idle");
                }}
              />

              {mode === "registro" ? (
                <Field
                  id="confirmar"
                  label="Confirmar contraseña"
                  type="password"
                  value={confirm}
                  autoComplete="new-password"
                  invalid={status === "error"}
                  errorId="auth-error"
                  onChange={(value) => {
                    setConfirm(value);
                    if (status === "error") setStatus("idle");
                  }}
                />
              ) : null}

              {status === "error" ? (
                <p id="auth-error" className="text-sm text-ultramarine">
                  {message}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={status === "sending"}
                className="group relative inline-flex w-full items-center justify-center overflow-hidden bg-ultramarine px-8 py-4 text-sm tracking-[0.14em] text-chalk-lit uppercase transition-colors duration-300 hover:bg-ultramarine-deep active:translate-y-[1px] disabled:opacity-60"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-chalk-lit/20 transition-transform duration-700 ease-out group-hover:translate-x-[400%]"
                />
                <span className="relative">
                  {status === "sending" ? "Un momento" : copy.submit}
                </span>
              </button>

              <p className="pt-2 text-center text-sm text-ink/55">
                {copy.switchHint}{" "}
                <Link
                  to={copy.switchTo}
                  className="tracking-[0.04em] text-ultramarine underline-offset-4 transition-colors hover:underline"
                >
                  {copy.switchLabel}
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
