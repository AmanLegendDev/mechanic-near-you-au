import crypto from "crypto";

// Signed token for one-click unsubscribe links. Uses CRON_SECRET so no extra
// secret is needed. Returns null when no secret is configured.
export function reminderToken(id) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return null;
  return crypto
    .createHmac("sha256", secret)
    .update(`unsubscribe:${String(id)}`)
    .digest("base64url");
}

export function verifyReminderToken(id, token) {
  const expected = reminderToken(id);
  if (!expected || !token) return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(String(token));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
