import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Routes publiques accessibles sans authentification
const PUBLIC_PATHS = ["/", "/login", "/auth/callback", "/support"];

export async function updateSession(request: NextRequest) {
  const { pathname } = request.nextUrl;

  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL || "https://jhxlgzonirwwcwrbchzs.supabase.co";
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(name: string) {
        return request.cookies.get(name)?.value;
      },
      set(name: string, value: string, options: CookieOptions) {
        request.cookies.set({
          name,
          value,
          ...options,
        });
        response = NextResponse.next({
          request: {
            headers: request.headers,
          },
        });
        response.cookies.set({
          name,
          value,
          ...options,
        });
      },
      remove(name: string, options: CookieOptions) {
        request.cookies.set({
          name,
          value: "",
          ...options,
        });
        response = NextResponse.next({
          request: {
            headers: request.headers,
          },
        });
        response.cookies.set({
          name,
          value: "",
          ...options,
        });
      },
    },
  });

  // Rafraîchir la session utilisateur
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Si l'utilisateur tente d'accéder à une route privée sans être connecté
  const isPublic = PUBLIC_PATHS.some((path) =>
    pathname === path || (path !== "/" && pathname.startsWith(path))
  );

  // Redirection sécurisée si non-authentifié sur route protégée (hors mode démo local)
  if (!user && !isPublic && !pathname.startsWith("/_next") && !pathname.includes(".")) {
    // Permettre l'accès si un token de session locale de test est présent dans les cookies
    const testSession = request.cookies.get("apexpro_demo_session")?.value;
    if (!testSession) {
      // Rediriger vers /login
      const redirectUrl = new URL("/login", request.url);
      redirectUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(redirectUrl);
    }
  }

  // Si l'utilisateur connecté tente d'accéder à /login, le rediriger vers /dashboard
  if (user && pathname === "/login") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return response;
}
