/*
 * Verifies the admin JWT (HS256) that /api/admin/login sets in the
 * "adminToken" cookie.
 *
 * Uses the Web Crypto API only, so it works in middleware (Edge or
 * Node.js runtime) without the jsonwebtoken package.
 */

function base64UrlToBytes(input) {
  const base64 = input.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  return bytes;
}

function bytesToString(bytes) {
  return new TextDecoder().decode(bytes);
}

export async function verifyAdminToken(token, secret) {
  if (!token || !secret || typeof token !== "string") {
    return false;
  }

  const parts = token.split(".");

  if (parts.length !== 3) {
    return false;
  }

  const [encodedHeader, encodedPayload, encodedSignature] = parts;

  try {
    const header = JSON.parse(bytesToString(base64UrlToBytes(encodedHeader)));

    if (header.alg !== "HS256") {
      return false;
    }

    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );

    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      base64UrlToBytes(encodedSignature),
      new TextEncoder().encode(`${encodedHeader}.${encodedPayload}`)
    );

    if (!valid) {
      return false;
    }

    const payload = JSON.parse(bytesToString(base64UrlToBytes(encodedPayload)));

    if (typeof payload.exp === "number" && payload.exp * 1000 < Date.now()) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

/*
 * API routes that anyone may call. Everything else under /api needs a
 * valid admin login.
 */
export function isPublicApiRequest(path, method) {
  const m = method.toUpperCase();
  const readOnly = m === "GET" || m === "HEAD";

  // Login and logout
  if (path === "/api/admin/login" || path === "/api/admin/logout") {
    return true;
  }

  // Customers create bookings and upload booking media from the public form
  if (
    (path === "/api/bookings/create" ||
      path === "/api/leads" ||
      path === "/api/booking-media/image" ||
      path === "/api/booking-media/video-upload") &&
    m === "POST"
  ) {
    return true;
  }

  // Service reminder emails: the unsubscribe link (GET from the email, POST
  // from one-click unsubscribe in mail apps) checks its own signed token, and
  // the daily cron endpoint checks its own CRON_SECRET bearer token.
  if (path === "/api/unsubscribe" && (m === "GET" || m === "POST")) {
    return true;
  }

  if (path === "/api/cron/service-reminders" && m === "GET") {
    return true;
  }

  // Google OAuth callback must be reachable by Google
  if (path === "/api/google-business-profile/callback" && readOnly) {
    return true;
  }

  if (!readOnly) {
    return false;
  }

  // Public, read-only data used by the website
  if (
    path === "/api/blogs" ||
    path === "/api/blogs/published" ||
    path.startsWith("/api/blogs/slug/") ||
    path === "/api/services" ||
    path.startsWith("/api/services/") ||
    path === "/api/availability" ||
    path === "/api/google-business-profile/reviews"
  ) {
    return true;
  }

  return false;
}
