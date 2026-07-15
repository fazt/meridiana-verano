import { createServerClient } from "@supabase/ssr";
import { getCookies, setCookie } from "@tanstack/react-start/server";
import { env } from "cloudflare:workers";

// Server-only Supabase access. This module never reaches the browser: the
// `.server.ts` suffix keeps it out of the client bundle, and `cloudflare:workers`
// only exists in the Worker runtime.
//
// SECURITY: the only key here is the PUBLISHABLE (anon) key. There is no
// service-role key anywhere in this Worker, so the app cannot grant itself
// permissions it was not given. Every rule is enforced by RLS inside Postgres:
// the public may read published catalog rows and insert a newsletter address,
// and nothing else. Admin writes ride the signed-in admin's own JWT.

type SupabaseEnv = {
  SUPABASE_URL?: string;
  SUPABASE_ANON_KEY?: string;
};

function config() {
  const { SUPABASE_URL, SUPABASE_ANON_KEY } = env as unknown as SupabaseEnv;
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error(
      "Supabase is not configured: SUPABASE_URL / SUPABASE_ANON_KEY are missing from the Worker env.",
    );
  }
  return { url: SUPABASE_URL, key: SUPABASE_ANON_KEY };
}

/**
 * A request-scoped client that carries the caller's session.
 *
 * Supabase writes its refreshed session back through the cookie adapter, so a
 * rotated token lands on the response of the very request that rotated it.
 */
export function supabaseServer() {
  const { url, key } = config();

  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return Object.entries(getCookies() ?? {}).map(([name, value]) => ({
          name,
          value: value ?? "",
        }));
      },
      setAll(cookiesToSet) {
        for (const { name, value, options } of cookiesToSet) {
          setCookie(name, value, {
            ...options,
            httpOnly: true,
            sameSite: "lax",
            secure: true,
            path: "/",
          });
        }
      },
    },
  });
}

export type SessionUser = {
  id: string;
  email: string;
  nombre: string;
  isAdmin: boolean;
};

/**
 * The caller, or null. Reads the profile rather than trusting anything in the
 * JWT payload: the role lives in a table only an admin can write, so a user
 * cannot mint their own admin claim.
 */
export async function currentUser(): Promise<SessionUser | null> {
  // Fast path: no auth cookie means no session, and asking Supabase about it
  // would spend two round trips to South America to be told so. Almost every
  // visitor is logged out, and every page consults this for the nav.
  const cookies = getCookies() ?? {};
  const hasSession = Object.keys(cookies).some(
    (name) => name.startsWith("sb-") && name.includes("auth-token"),
  );
  if (!hasSession) return null;

  const supabase = supabaseServer();

  // getUser() revalidates against the auth server; getSession() would trust
  // whatever the cookie says.
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("nombre, role, email")
    .eq("id", user.id)
    .maybeSingle();

  return {
    id: user.id,
    email: profile?.email ?? user.email ?? "",
    nombre: profile?.nombre ?? "",
    isAdmin: profile?.role === "admin",
  };
}

/** Throws unless the caller is an admin. RLS enforces this again in Postgres. */
export async function requireAdmin(): Promise<SessionUser> {
  const user = await currentUser();
  if (!user?.isAdmin) throw new Error("No autorizado");
  return user;
}
