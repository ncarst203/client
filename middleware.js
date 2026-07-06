import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

const PROTECTED = ["/dashboard", "/application", "/contract", "/assets", "/project", "/support"];

export async function middleware(req) {
  let res = NextResponse.next({ request: req });
  const needsAuth = PROTECTED.some((p) => req.nextUrl.pathname.startsWith(p));
  try {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      { cookies: {
          getAll: () => req.cookies.getAll(),
          setAll: (all) => {
            all.forEach(({ name, value }) => req.cookies.set(name, value));
            res = NextResponse.next({ request: req });
            all.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
          },
      } }
    );
    const { data: { user } } = await supabase.auth.getUser();
    if (needsAuth && !user) {
      const url = req.nextUrl.clone(); url.pathname = "/login";
      return NextResponse.redirect(url);
    }
  } catch {
    if (needsAuth) {
      const url = req.nextUrl.clone(); url.pathname = "/login";
      return NextResponse.redirect(url);
    }
  }
  return res;
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico|images).*)"] };
