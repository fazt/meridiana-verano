import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { CtaMeridian } from "./cta/CtaMeridian";
import { signIn, signUp } from "../../lib/api/auth.functions";
import { me } from "../../lib/api/auth.functions";

// The account gate. Real auth: Supabase sessions written as httpOnly cookies by
// the server, so the browser never holds a token.
//
// Layout is a hard split, not a form floating on an empty page: an editorial
// plate holds the left half at lg, the form takes the right. Below lg the plate
// drops rather than shrinking into a decorative band.

type Mode = "entrar" | "registro";
type Status = "idle" | "sending" | "error";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const COPY: Record<
  Mode,
  {
    hour: string;
    title: string;
    lead: string;
    submit: string;
    plate: string;
    plateAlt: string;
    aside: string;
    switchHint: string;
    switchLabel: string;
    switchTo: "/cuenta/entrar" | "/cuenta/registro";
  }
> = {
  entrar: {
    hour: "11:58",
    title: "Entrar",
    lead: "Tu cuenta guarda tallas, pedidos y la carta del mediodía.",
    submit: "Entrar",
    plate: "/assets/look-2.webp",
    plateAlt:
      "Mujer con camisa de lino, pantalón ancho y sombrero de rafia sobre escalones de piedra",
    aside: "Dos minutos para el mediodía.",
    switchHint: "¿Aún no tienes cuenta?",
    switchLabel: "Crear una",
    switchTo: "/cuenta/registro",
  },
  registro: {
    hour: "12:02",
    title: "Crear cuenta",
    lead: "Una cuenta para guardar tallas, pedidos y la carta del mediodía.",
    submit: "Crear cuenta",
    plate: "/assets/look-4.webp",
    plateAlt:
      "Mujer con camisa de lino y gafas de sol frente a un muro de cal iluminado",
    aside: "Dos minutos pasado el mediodía.",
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
  onChange,
}: {
  id: string;
  label: string;
  type: "email" | "password" | "text";
  value: string;
  autoComplete: string;
  invalid?: boolean;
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
        aria-describedby={invalid ? "auth-error" : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full border-b border-ink/25 bg-transparent py-3 text-base text-ink transition-colors duration-300 placeholder:text-ink/35 focus:border-ultramarine focus:outline-none"
      />
    </div>
  );
}

export function AuthPanel({ mode }: { mode: Mode }) {
  const copy = COPY[mode];
  const navigate = useNavigate();
  const router = useRouter();

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  function fail(text: string) {
    setMessage(text);
    setStatus("error");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (mode === "registro" && nombre.trim().length < 2) {
      return fail("Escribe tu nombre para continuar.");
    }
    if (!EMAIL.test(email.trim())) {
      return fail("Ese correo no parece válido. Revísalo y vuelve a intentarlo.");
    }
    if (password.length < 8) {
      return fail("La contraseña necesita al menos 8 caracteres.");
    }
    if (mode === "registro" && password !== confirm) {
      return fail("Las contraseñas no coinciden.");
    }

    setStatus("sending");
    setMessage("");

    const result =
      mode === "entrar"
        ? await signIn({ data: { email, password } })
        : await signUp({ data: { nombre, email, password } });

    if (!result.ok) return fail(result.error ?? "No se pudo continuar.");

    // The session cookie only exists after the server responded, so the router
    // has to re-run its loaders before anything reads it.
    await router.invalidate();
    const user = await me();
    void navigate({ to: user?.isAdmin ? "/panel" : "/tienda", search: user?.isAdmin ? undefined : {} });
  }

  return (
    <section className="grid lg:min-h-[calc(100dvh-72px)] lg:grid-cols-2">
      {/* The plate. Dropped below lg rather than squeezed into a banner. */}
      <div className="relative hidden lg:block">
        <img
          src={copy.plate}
          alt={copy.plateAlt}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-10">
          <p className="font-display text-2xl tracking-tight text-chalk-lit">
            {copy.aside}
          </p>
        </div>
      </div>

      <div className="plaster flex items-center px-6 py-16 md:py-24 lg:px-16">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-4">
            <span className="text-xs tabular-nums text-ultramarine">
              {copy.hour}
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-ink/20" />
          </div>

          <h1 className="mt-6 font-display text-4xl leading-[1] tracking-tighter md:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-4 max-w-[40ch] text-base leading-relaxed text-ink/60">
            {copy.lead}
          </p>

          <form onSubmit={onSubmit} noValidate className="mt-10 space-y-6">
            {mode === "registro" ? (
              <Field
                id="nombre"
                label="Nombre"
                type="text"
                value={nombre}
                autoComplete="name"
                onChange={(value) => {
                  setNombre(value);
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
              autoComplete={mode === "entrar" ? "current-password" : "new-password"}
              invalid={status === "error"}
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

            <div className="pt-2">
              <CtaMeridian from={copy.hour} disabled={status === "sending"}>
                {status === "sending" ? "Un momento" : copy.submit}
              </CtaMeridian>
            </div>
          </form>

          <p className="mt-8 border-t border-ink/15 pt-6 text-sm text-ink/55">
            {copy.switchHint}{" "}
            <Link
              to={copy.switchTo}
              className="text-ultramarine underline-offset-4 transition-colors hover:underline"
            >
              {copy.switchLabel}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
