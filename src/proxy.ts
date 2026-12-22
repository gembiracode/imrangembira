import { NextResponse, type NextRequest } from "next/server";

// English pages live at "/" (no prefix), Indonesian pages at "/id", Malay pages at "/ms".
// Internally every page sits under app/[lang], so "/works" is served from "/en/works".
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (/^\/(id|ms)(\/|$)/.test(pathname)) return NextResponse.next();

  // "/en/works" is the same page as "/works": keep one address per page.
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals and files with an extension (images, CV, favicon).
  matcher: ["/((?!_next/|api/|.*\\..*).*)"],
};
