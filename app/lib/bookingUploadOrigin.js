const PRODUCTION_UPLOAD_ORIGINS = new Set([
  "https://mechanicnearyou.com.au",
  "https://www.mechanicnearyou.com.au",
]);

const DEVELOPMENT_UPLOAD_ORIGINS = new Set([
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);

/**
 * Validate browser upload requests against explicit trusted origins.
 *
 * Do not compare Origin with new URL
 * 
 * (req.url).origin: behind a reverse proxy,
 * Next.js may see the internal upstream URL rather than the public HTTPS URL.
 */
export function isAllowedBookingUploadOrigin(req) {
  const origin = req.headers.get("origin");
  if (!origin) return false;

  try {
    const parsed = new URL(origin);
    if (parsed.origin !== origin) return false;

    if (PRODUCTION_UPLOAD_ORIGINS.has(parsed.origin)) return true;

    return (
      process.env.NODE_ENV !== "production" &&
      DEVELOPMENT_UPLOAD_ORIGINS.has(parsed.origin)
    );
  } catch {
    return false;
  }
}
