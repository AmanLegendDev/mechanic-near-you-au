
import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
} from "node:crypto";

export type GoogleBusinessSession = {
  refreshToken: string;
  accountId: string;
  locationId: string;
};

function getKey() {
  const secret = process.env.GOOGLE_CLIENT_SECRET;

  if (!secret) {
    throw new Error("GOOGLE_CLIENT_SECRET is not configured.");
  }

  return createHash("sha256").update(secret).digest();
}

export function encryptGoogleSession(
  session: GoogleBusinessSession
) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", getKey(), iv);

  const encrypted = Buffer.concat([
    cipher.update(JSON.stringify(session), "utf8"),
    cipher.final(),
  ]);

  const tag = cipher.getAuthTag();

  return Buffer.concat([iv, tag, encrypted]).toString("base64url");
}

export function decryptGoogleSession(
  value: string
): GoogleBusinessSession {
  const buffer = Buffer.from(value, "base64url");

  if (buffer.length < 29) {
    throw new Error("Invalid Google session.");
  }

  const iv = buffer.subarray(0, 12);
  const tag = buffer.subarray(12, 28);
  const encrypted = buffer.subarray(28);

  const decipher = createDecipheriv("aes-256-gcm", getKey(), iv);
  decipher.setAuthTag(tag);

  const decrypted = Buffer.concat([
    decipher.update(encrypted),
    decipher.final(),
  ]).toString("utf8");

  const session = JSON.parse(decrypted) as GoogleBusinessSession;

  if (
    !session.refreshToken ||
    !session.accountId ||
    !session.locationId
  ) {
    throw new Error("Incomplete Google Business Profile session.");
  }

  return session;
}
