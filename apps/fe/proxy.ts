import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const hasToken = request.cookies.has("token");
  const pathname = request.nextUrl.pathname;
  const isAuthPage = pathname.startsWith("/auth/");
  const isProtectedPage = ["/dashboard", "/analytics", "/traces"].some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  if (isAuthPage && hasToken) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  if (isProtectedPage && !hasToken) {
    return NextResponse.redirect(new URL("/auth/signin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/auth/:path*", "/analytics/:path*", "/traces/:path*",],
};
