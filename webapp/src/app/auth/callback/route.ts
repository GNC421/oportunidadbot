import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Valida el parámetro `next` contra open redirects: solo paths relativos que
 * empiecen por "/" y no por "//" ni "/\\", rechazando variantes codificadas.
 */
function sanitizeNextPath(raw: string | null): string | null {
  if (!raw) return null;
  let decoded = raw;
  try {
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const next = decodeURIComponent(decoded);
      if (next === decoded) break;
      decoded = next;
    }
  } catch {
    return null;
  }
  if (!decoded.startsWith("/")) return null;
  if (decoded.startsWith("//") || decoded.startsWith("/\\")) return null;
  if (decoded.includes("\\")) return null;
  return decoded;
}

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const type = searchParams.get("type");
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  const fallbackPath = type === "recovery" ? "/reset-password" : "/";
  const next = sanitizeNextPath(searchParams.get("next")) ?? fallbackPath;

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.redirect(new URL("/login", origin));
  }

  if (searchParams.get("error")) {
    // Anti-enumeration: same generic error redirect regardless of flow type
    return NextResponse.redirect(new URL("/login?error=callback", origin));
  }

  if (!code) {
    return NextResponse.redirect(new URL("/login", origin));
  }

  const response = NextResponse.redirect(new URL(next, origin));
  const cookieStore = await cookies();
  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    // Anti-enumeration: same generic error redirect regardless of flow type
    return NextResponse.redirect(new URL("/login?error=callback", origin));
  }

  return response;
}
