import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";
import { LOCKED } from "@/lib/plan";
// Pages that need a signed-in user. Everything else (landing, /ats, /templates/*, /pricing, 404s, robots.txt) is public.
const PROTECTED_ROUTES = ["/jobs", "/tailor", "/profile", "/billing", "/upgrade", "/ats-check", "/resume-templates", "/onboarding", "/start"];
const isProtected = (pathname) => PROTECTED_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));
/**
 * Refreshes the Supabase session and applies page-level redirects.
 * This is UX only. The Python API verifies the token itself and is the real boundary.
 */
export async function updateSession(request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  // Without Supabase config, only allow pass-through in local development.
  if (!url || !key) {
    if (process.env.NODE_ENV === "production") {
      return new NextResponse("Auth is not configured", { status: 500 });
    }
    return NextResponse.next({ request });
  }
  let response = NextResponse.next({ request });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { pathname } = request.nextUrl;
  const isPublic = !isProtected(pathname);
  const redirectTo = (path) => {
    const target = request.nextUrl.clone();
    target.pathname = path;
    target.search = "";
    return NextResponse.redirect(target);
  };
  if (!user) {
    return isPublic ? response : redirectTo("/login");
  }
  if (pathname === "/login" || pathname === "/signup") return redirectTo("/start");
  if (isPublic) return response;
  // Signed in: send people who haven't finished onboarding to /onboarding.
  const { data: profile } = await supabase.from("profiles").select("onboarded_at").eq("id", user.id).maybeSingle();
  const onboarded = Boolean(profile?.onboarded_at);
  if (!onboarded && pathname !== "/onboarding") return redirectTo("/onboarding");
  if (onboarded && pathname === "/onboarding") return redirectTo("/start");

  // Free plan: only the ATS check (plus profile, billing and pricing). Jobs, Tailor and Templates need Pro.
  // The plan lives in `entitlements`, which people can read but not change. No row means Free.
  const lockedEntry = Object.entries(LOCKED).find(([route]) => pathname === route || pathname.startsWith(`${route}/`));
  if (lockedEntry || pathname === "/start") {
    const { data: entitlement } = await supabase.from("entitlements").select("plan").eq("user_id", user.id).maybeSingle();
    const pro = entitlement?.plan === "pro";
    if (pathname === "/start") return redirectTo(pro ? "/jobs" : "/ats-check");
    if (!pro) {
      const target = request.nextUrl.clone();
      target.pathname = "/upgrade";
      target.search = `?feature=${lockedEntry[1].key}`;
      return NextResponse.redirect(target);
    }
  }
  return response;
}
