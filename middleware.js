import { NextResponse } from "next/server";
import { verifyAdminToken, isPublicApiRequest } from "@/app/lib/adminAuth";

// Services that are permanently discontinued
const gonePaths = new Set([
  "/services/wrong-fuel-rescue",
  "/services/wrong-fuel-rescue-melbourne",
]);

export async function middleware(req) {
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

  const token = req.cookies.get("adminToken")?.value;

  // Admin API routes: require a valid admin login
  if (path.startsWith("/api/")) {
    if (isPublicApiRequest(path, req.method)) {
      return NextResponse.next();
    }

    const isAdmin = await verifyAdminToken(token, process.env.JWT_SECRET);

    if (!isAdmin) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    return NextResponse.next();
  }

  // Admin pages: require a valid admin login
  if (path.startsWith("/admin") && path !== "/admin/login") {
    const isAdmin = await verifyAdminToken(token, process.env.JWT_SECRET);

    if (!isAdmin) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/api/:path*",
    "/services/wrong-fuel-rescue",
    "/services/wrong-fuel-rescue-melbourne",
  ],
};
