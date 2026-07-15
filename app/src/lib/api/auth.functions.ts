import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { currentUser, supabaseServer, type SessionUser } from "../supabase.server";

// Auth lives entirely on the server. The browser never holds the session: the
// tokens are httpOnly cookies written by @supabase/ssr through the cookie
// adapter, so a XSS bug cannot read them out of localStorage, because they were
// never there.

const credentials = z.object({
  email: z.string().email("Ese correo no parece válido."),
  password: z.string().min(8, "La contraseña necesita al menos 8 caracteres."),
});

/**
 * Supabase's own errors are English and leak whether an address exists. These
 * are Spanish, and deliberately vague about which half was wrong.
 */
function loginMessage(code: string | undefined): string {
  switch (code) {
    case "invalid_credentials":
      return "El correo o la contraseña no coinciden.";
    case "email_not_confirmed":
      return "Confirma tu correo antes de entrar.";
    case "over_request_rate_limit":
      return "Demasiados intentos. Espera un momento.";
    default:
      return "No se pudo entrar. Inténtalo de nuevo.";
  }
}

export const signIn = createServerFn({ method: "POST" })
  .inputValidator(credentials)
  .handler(async ({ data }): Promise<{ ok: boolean; error?: string }> => {
    const supabase = supabaseServer();
    const { error } = await supabase.auth.signInWithPassword({
      email: data.email.trim().toLowerCase(),
      password: data.password,
    });
    if (error) return { ok: false, error: loginMessage(error.code) };
    return { ok: true };
  });

export const signUp = createServerFn({ method: "POST" })
  .inputValidator(credentials.extend({ nombre: z.string().min(2, "Escribe tu nombre.") }))
  .handler(async ({ data }): Promise<{ ok: boolean; error?: string }> => {
    const supabase = supabaseServer();
    const { error } = await supabase.auth.signUp({
      email: data.email.trim().toLowerCase(),
      password: data.password,
      // The trigger reads this to fill profiles.nombre. The role is NOT taken
      // from here; it is decided server-side against admin_emails, which no
      // client can write.
      options: { data: { nombre: data.nombre.trim() } },
    });
    if (error) {
      if (error.code === "user_already_exists") {
        return { ok: false, error: "Ya hay una cuenta con ese correo." };
      }
      if (error.code === "weak_password") {
        return { ok: false, error: "Esa contraseña es demasiado débil." };
      }
      return { ok: false, error: "No se pudo crear la cuenta. Inténtalo de nuevo." };
    }
    return { ok: true };
  });

export const signOut = createServerFn({ method: "POST" }).handler(async () => {
  const supabase = supabaseServer();
  await supabase.auth.signOut();
  return { ok: true as const };
});

export const me = createServerFn({ method: "GET" }).handler(
  async (): Promise<SessionUser | null> => currentUser(),
);
