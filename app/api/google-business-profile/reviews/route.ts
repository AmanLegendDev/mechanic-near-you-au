
import { NextRequest, NextResponse } from "next/server";
import { decryptGoogleSession } from "../../../lib/google-business-profile-token";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GOOGLE_REVIEWS_API = "https://mybusiness.googleapis.com/v4";

export async function GET(request: NextRequest) {
  const encryptedSession = request.cookies.get(
    "google_business_session"
  )?.value;

  if (!encryptedSession) {
    return NextResponse.json(
      { error: "Connect Google Business Profile first." },
      { status: 401 }
    );
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return NextResponse.json(
      { error: "Google OAuth environment variables are missing." },
      { status: 500 }
    );
  }

  try {
    const session = decryptGoogleSession(encryptedSession);

    const tokenResponse = await fetch(
      "https://oauth2.googleapis.com/token",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          client_id: clientId,
          client_secret: clientSecret,
          refresh_token: session.refreshToken,
          grant_type: "refresh_token",
        }),
        cache: "no-store",
      }
    );

    if (!tokenResponse.ok) {
      console.error("Google token refresh failed:", tokenResponse.status);

      return NextResponse.json(
        { error: "Google authorization expired or was revoked. Reconnect Google." },
        { status: 502 }
      );
    }

    const tokenData = await tokenResponse.json();
    const accessToken = tokenData.access_token as string | undefined;

    if (!accessToken) {
      return NextResponse.json(
        { error: "Google did not return an access token." },
        { status: 502 }
      );
    }

    const reviewsUrl = new URL(
      `${GOOGLE_REVIEWS_API}/accounts/${encodeURIComponent(
        session.accountId
      )}/locations/${encodeURIComponent(session.locationId)}/reviews`
    );

    reviewsUrl.searchParams.set("pageSize", "50");

    const pageToken = request.nextUrl.searchParams.get("pageToken");
    if (pageToken) {
      reviewsUrl.searchParams.set("pageToken", pageToken);
    }

    const reviewsResponse = await fetch(reviewsUrl, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!reviewsResponse.ok) {
      const details = await reviewsResponse.text();

      console.error("Google reviews API failed:", {
        status: reviewsResponse.status,
        details: details.slice(0, 1000),
      });

      return NextResponse.json(
        { error: "Google Business Profile could not return reviews. Check server logs." },
        { status: 502 }
      );
    }

    const data = await reviewsResponse.json();

    return NextResponse.json(
      {
        reviews: data.reviews ?? [],
        averageRating: data.averageRating ?? null,
        totalReviewCount: data.totalReviewCount ?? null,
        nextPageToken: data.nextPageToken ?? null,
      },
      {
        headers: {
          "Cache-Control": "private, no-store",
        },
      }
    );
  } catch (error) {
    console.error("Google reviews fetch error:", error);

    return NextResponse.json(
      { error: "Unable to read the Google session. Reconnect Google." },
      { status: 500 }
    );
  }
}
