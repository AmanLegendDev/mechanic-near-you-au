
import { NextRequest, NextResponse } from "next/server";
import { encryptGoogleSession } from "../../../lib/google-business-profile-token";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const REDIRECT_URI =
  process.env.GOOGLE_REDIRECT_URI ??
  "https://www.mechanicnearyou.com.au/api/google-business-profile/callback";

const ADMIN_PAGE = "/admin/google-reviews";

function redirectWithStatus(origin: string, status: string) {
  return NextResponse.redirect(
    new URL(`${ADMIN_PAGE}?google_oauth=${encodeURIComponent(status)}`, origin)
  );
}

async function getJson(url: string, accessToken: string) {
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  });

  if (!response.ok) {
    const detail = await response.text();
    console.error("Google Business Profile API error:", {
      status: response.status,
      detail: detail.slice(0, 1000),
    });
    throw new Error(`Google API returned ${response.status}.`);
  }

  return response.json();
}

function numericId(resourceName: string, prefix: string) {
  const match = resourceName.match(
    new RegExp(`^${prefix}/([^/]+)$`)
  );

  return match?.[1] ?? "";
}

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const oauthError = searchParams.get("error");
  const savedState = request.cookies.get("google_oauth_state")?.value;

  if (oauthError) {
    const response = redirectWithStatus(origin, "denied");
    response.cookies.delete("google_oauth_state");
    return response;
  }

  if (!code || !state || !savedState || state !== savedState) {
    const response = redirectWithStatus(origin, "invalid_state");
    response.cookies.delete("google_oauth_state");
    return response;
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    const response = redirectWithStatus(origin, "missing_config");
    response.cookies.delete("google_oauth_state");
    return response;
  }

  try {
    const tokenResponse = await fetch(
      "https://oauth2.googleapis.com/token",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          code,
          client_id: clientId,
          client_secret: clientSecret,
          redirect_uri: REDIRECT_URI,
          grant_type: "authorization_code",
        }),
        cache: "no-store",
      }
    );

    const tokens = await tokenResponse.json();

    if (!tokenResponse.ok || !tokens.access_token) {
      console.error("Google token exchange failed:", tokenResponse.status);
      return redirectWithStatus(origin, "token_exchange_failed");
    }

    if (!tokens.refresh_token) {
      return redirectWithStatus(origin, "no_refresh_token");
    }

    const accessToken = tokens.access_token as string;

    const accountsData = await getJson(
      "https://mybusinessaccountmanagement.googleapis.com/v1/accounts",
      accessToken
    );

    const accounts: Array<{ name?: string }> =
      accountsData.accounts ?? [];

    const candidates: Array<{
      accountId: string;
      locationId: string;
      title: string;
    }> = [];

    for (const account of accounts) {
      if (!account.name?.startsWith("accounts/")) continue;

      const accountId = numericId(account.name, "accounts");
      if (!accountId) continue;

      const locationsUrl = new URL(
        `https://mybusinessbusinessinformation.googleapis.com/v1/${account.name}/locations`
      );

      locationsUrl.searchParams.set("readMask", "name,title,storeCode");
      locationsUrl.searchParams.set("pageSize", "100");

      const locationsData = await getJson(
        locationsUrl.toString(),
        accessToken
      );

      const locations: Array<{ name?: string; title?: string }> =
        locationsData.locations ?? [];

      for (const location of locations) {
        if (!location.name?.startsWith("locations/")) continue;

        const locationId = numericId(location.name, "locations");
        if (!locationId) continue;

        candidates.push({
          accountId,
          locationId,
          title: location.title ?? "",
        });
      }
    }

    const matching = candidates.filter((item) =>
      item.title.toLowerCase().includes("mechanic near you")
    );

    const selected =
      matching.length === 1
        ? matching[0]
        : matching.length === 0 && candidates.length === 1
          ? candidates[0]
          : null;

    if (!selected) {
      console.error("Could not uniquely identify business location.", {
        accountsFound: accounts.length,
        locationsFound: candidates.length,
        matchingLocations: matching.length,
      });

      return redirectWithStatus(origin, "location_not_identified");
    }

    const encryptedSession = encryptGoogleSession({
      refreshToken: tokens.refresh_token as string,
      accountId: selected.accountId,
      locationId: selected.locationId,
    });

    const response = redirectWithStatus(origin, "connected");

    response.cookies.set("google_business_session", encryptedSession, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 180,
    });

    response.cookies.delete("google_oauth_state");
    response.headers.set("Cache-Control", "no-store");

    return response;
  } catch (error) {
    console.error("Google OAuth callback error:", error);
    return redirectWithStatus(origin, "setup_failed");
  }
}
