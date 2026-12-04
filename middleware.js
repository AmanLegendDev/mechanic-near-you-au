
import { NextResponse } from "next/server";

// Services that are permanently discontinued
const gonePaths = new Set([
  "/services/wrong-fuel-rescue",
  "/services/wrong-fuel-rescue-melbourne",
]);

export function middleware(req) {
  const path = req.nextUrl.pathname.replace(/\/+$/, "") || "/";

  // Return 410 Gone for discontinued services
  if (gonePaths.has(path)) {
    return new Response("410 Gone", {
      status: 410,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Robots-Tag": "noindex",
      },
    });
  }

  // Existing admin authentication
  const token = req.cookies.get("adminToken");

  if (
    path.startsWith("/admin") &&
    path !== "/admin/login"
  ) {
    if (!token) {
      return NextResponse.redirect(
        new URL("/login", req.url)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/services/wrong-fuel-rescue",
    "/services/wrong-fuel-rescue-melbourne",
  ],
};
