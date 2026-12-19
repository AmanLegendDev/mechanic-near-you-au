const PRODUCTION_UPLOAD_ORIGINS = new Set([
  "https://mechanicnearyou.com.au",
  "https://www.mechanicnearyou.com.au",
  "https://mechanic-near-you.vercel.app",
]);

const DEVELOPMENT_UPLOAD_ORIGINS = new Set([
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);

// Allow only this Vercel project's deployment URLs, not every *.vercel.app host.
const VERCEL_DEPLOYMENT_HOST =
  /^mechanic-near-you-[a-z0-9-]+-amanlegenddevs-projects\.vercel\.app$/;

/**
 * Validate browser upload requests against explicit trusted origins.
 *
 * Behind a reverse proxy, req.url may contain an internal upstream URL.
 * Use the browser Origin header and compare its parsed origin/hostname.
 */
export function isAllowedBookingUploadOrigin(req) {
  const origin = req.headers.get("origin");
  if (!origin) return false;

  try {
    const parsed = new URL(origin);
    if (parsed.origin !== origin) return false;

    if (PRODUCTION_UPLOAD_ORIGINS.has(parsed.origin)) return true;

    if (
      parsed.protocol === "https:" &&
      VERCEL_DEPLOYMENT_HOST.test(parsed.hostname)
    ) {
      return true;
    }

    return (
      process.env.NODE_ENV !== "production" &&
      DEVELOPMENT_UPLOAD_ORIGINS.has(parsed.origin)
    );
  } catch {
    return false;
  }
}
