
"use client";

import { useCallback, useEffect, useState } from "react";

type GoogleReview = {
  reviewId?: string;
  reviewer?: {
    displayName?: string;
    profilePhotoUrl?: string;
    isAnonymous?: boolean;
  };
  starRating?: string;
  comment?: string;
  createTime?: string;
  updateTime?: string;
};

type ReviewsResponse = {
  reviews?: GoogleReview[];
  averageRating?: number | null;
  totalReviewCount?: number | null;
  nextPageToken?: string | null;
  error?: string;
};

function formatDate(value?: string) {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function ratingNumber(value?: string) {
  const ratings: Record<string, number> = {
    ONE: 1,
    TWO: 2,
    THREE: 3,
    FOUR: 4,
    FIVE: 5,
  };

  return ratings[value ?? ""] ?? 0;
}

export default function GoogleReviewsPage() {
  const [reviews, setReviews] = useState<GoogleReview[]>([]);
  const [averageRating, setAverageRating] = useState<number | null>(null);
  const [totalReviewCount, setTotalReviewCount] = useState<number | null>(
    null
  );
  const [nextPageToken, setNextPageToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const fetchReviews = useCallback(async (pageToken?: string) => {
    if (pageToken) {
      setLoadingMore(true);
    } else {
      setLoading(true);
      setError("");
    }

    try {
      const query = pageToken
        ? `?pageToken=${encodeURIComponent(pageToken)}`
        : "";

      const response = await fetch(
        `/api/google-business-profile/reviews${query}`,
        {
          method: "GET",
          cache: "no-store",
          credentials: "same-origin",
        }
      );

      const data: ReviewsResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load Google reviews.");
      }

      setReviews((previous) =>
        pageToken
          ? [...previous, ...(data.reviews ?? [])]
          : data.reviews ?? []
      );

      setAverageRating(data.averageRating ?? null);
      setTotalReviewCount(data.totalReviewCount ?? null);
      setNextPageToken(data.nextPageToken ?? null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading reviews."
      );
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchReviews();
  }, [fetchReviews]);

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
              Mechanic Near You
            </p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Google Business Reviews
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Reviews fetched from your connected Google Business Profile.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void fetchReviews()}
            disabled={loading || loadingMore}
            className="rounded-xl bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Loading..." : "Refresh Reviews"}
          </button>
        </header>

        <section className="mb-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <p className="text-sm text-slate-400">Average Google Rating</p>
            <p className="mt-3 text-4xl font-bold">
              {averageRating !== null
                ? averageRating.toFixed(1)
                : "—"}
              <span className="ml-2 text-xl text-amber-400">★</span>
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <p className="text-sm text-slate-400">Total Google Reviews</p>
            <p className="mt-3 text-4xl font-bold">
              {totalReviewCount ?? "—"}
            </p>
          </div>
        </section>

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-200"
          >
            {error}
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl border border-white/10 p-10 text-center text-slate-400">
            Fetching Google reviews...
          </div>
        ) : reviews.length === 0 && !error ? (
          <div className="rounded-2xl border border-white/10 p-10 text-center">
            <h2 className="text-lg font-semibold">No reviews found</h2>
            <p className="mt-2 text-sm text-slate-400">
              Check that the correct Google account and business location are
              configured.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {reviews.map((review, index) => {
              const rating = ratingNumber(review.starRating);

              return (
                <article
                  key={review.reviewId ?? `${review.createTime}-${index}`}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
                >
                  <div className="flex items-start gap-3">
                    {review.reviewer?.profilePhotoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={review.reviewer.profilePhotoUrl}
                        alt=""
                        className="h-11 w-11 rounded-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-500/20 font-bold text-blue-300">
                        {(review.reviewer?.displayName || "G")
                          .charAt(0)
                          .toUpperCase()}
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <h2 className="font-semibold">
                        {review.reviewer?.displayName || "Google user"}
                      </h2>
                      <div
                        className="mt-1 text-amber-400"
                        role="img"
                        aria-label={`${rating} out of 5 stars`}
                      >
                        {"★".repeat(rating)}
                        <span className="text-slate-700">
                          {"★".repeat(5 - rating)}
                        </span>
                      </div>
                    </div>

                    <time className="shrink-0 text-xs text-slate-400">
                      {formatDate(review.createTime)}
                    </time>
                  </div>

                  <p className="mt-5 whitespace-pre-line text-sm leading-7 text-slate-300">
                    {review.comment || "No written comment."}
                  </p>
                </article>
              );
            })}
          </div>
        )}

        {!loading && nextPageToken && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => void fetchReviews(nextPageToken)}
              disabled={loadingMore}
              className="rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold transition hover:bg-white/10 disabled:opacity-50"
            >
              {loadingMore ? "Loading more..." : "Load More Reviews"}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
