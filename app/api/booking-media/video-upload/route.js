import { createHash } from "node:crypto";

export const runtime = "nodejs";

const VIDEO_TYPES = new Set(["video/mp4", "video/webm", "video/quicktime"]);
const recentRequests = new Map();
const MAX_REQUESTS_PER_HOUR = 8;

function isSameOrigin(req) {
  const origin = req.headers.get("origin");
  return !origin || origin === new URL(req.url).origin;
}

function allowRequest(req) {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const entry = recentRequests.get(ip);

  if (!entry || now - entry.startedAt > 60 * 60 * 1000) {
    recentRequests.set(ip, { startedAt: now, count: 1 });
    return true;
  }

  if (entry.count >= MAX_REQUESTS_PER_HOUR) return false;
  entry.count += 1;
  return true;
}

export async function POST(req) {
  try {
    if (!isSameOrigin(req)) {
      return Response.json({ error: "Invalid upload origin." }, { status: 403 });
    }

    if (!allowRequest(req)) {
      return Response.json({ error: "Upload limit reached. Please try again later." }, { status: 429 });
    }

    const apiKey = process.env.BUNNY_STREAM_API_KEY;
    const libraryId = process.env.BUNNY_STREAM_LIBRARY_ID;

    if (!apiKey || !libraryId) {
      return Response.json({ error: "Bunny Stream is not configured." }, { status: 503 });
    }

    const body = await req.json();
    const title = typeof body.title === "string" ? body.title.trim().slice(0, 120) : "Customer vehicle video";
    const fileType = typeof body.fileType === "string" ? body.fileType : "";

    if (!VIDEO_TYPES.has(fileType)) {
      return Response.json({ error: "Only MP4, MOV and WEBM videos are allowed." }, { status: 400 });
    }

    const createResponse = await fetch(
      `https://video.bunnycdn.com/library/${encodeURIComponent(libraryId)}/videos`,
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          AccessKey: apiKey,
        },
        body: JSON.stringify({ title: title || "Customer vehicle video" }),
        cache: "no-store",
      }
    );

    if (!createResponse.ok) {
      const details = await createResponse.text().catch(() => "");
      console.error("Bunny Stream create-video failed:", createResponse.status, details);
      return Response.json({ error: "Could not prepare video upload." }, { status: 502 });
    }

    const video = await createResponse.json();
    const videoId = video.guid;
    if (!videoId) {
      return Response.json({ error: "Bunny Stream did not return a video ID." }, { status: 502 });
    }

    const expirationTime = Math.floor(Date.now() / 1000) + 3 * 60 * 60;
    const signature = createHash("sha256")
      .update(`${libraryId}${apiKey}${expirationTime}${videoId}`)
      .digest("hex");

    return Response.json({
      videoId,
      libraryId,
      expirationTime,
      signature,
      embedUrl: `https://player.mediadelivery.net/embed/${libraryId}/${videoId}`,
    });
  } catch (error) {
    console.error("Bunny Stream upload initialization error:", error);
    return Response.json({ error: "Could not prepare video upload." }, { status: 500 });
  }
}
