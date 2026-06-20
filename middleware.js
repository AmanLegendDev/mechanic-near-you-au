import { NextResponse } from "next/server";

export function middleware(req) {

  const token =
    req.cookies.get("adminToken");

  const path =
    req.nextUrl.pathname;

  if (
    path.startsWith("/admin") &&
    path !== "/admin/login"
  ) {

    if (!token) {

      return NextResponse.redirect(
        new URL(
          "/login",
          req.url
        )
      );

    }

  }

  return NextResponse.next();

}

export const config = {
  matcher: ["/admin/:path*"],
};