
"use client";

import React from "react";

// ============================================================================
// CONSTANTS
// ============================================================================

const GOOGLE_RATING = 4.8;
const TOTAL_REVIEWS = 79;

const GOOGLE_MAPS_URL_PRIMARY =
  "https://maps.app.goo.gl/J9QGpnptqpSEjL3Y6?g_st=iw";

const FEATURED_REVIEWS = [
  {
    id: "rev-1",
    author: "Rahul Radhakrishnan",
    rating: 5,
    text: '"Ankit was very helpful with fixing our side mirror very quickly. Highly recommend."',
    dateRelative: "1 week ago",
  },
  {
    id: "rev-2",
    author: "Anshaj Dhingra",
    rating: 5,
    text: '"Excellent, honest service for my hybrid vehicle. Fast turnaround, reasonable rates, and high-quality workmanship. I appreciate the clear communication and professional approach. Will be returning for future maintenance."',
    dateRelative: "3 weeks ago",
  },
  {
    id: "rev-3",
    author: "Kashif Ch.",
    rating: 5,
    text: '"Ankit is excellent, does the job keenly and prices are good."',
    dateRelative: "1 month ago",
  },
];

const TRUST_BADGES = [
  "Melbourne West Coverage",
  "Upfront Pricing",
  "Mobile Service",
  "Direct Mechanic Contact",
  "Customer Reviews",
];

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

function StarIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 22 20"
    >
      <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
    </svg>
  );
}

function GoogleLogo() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5 shrink-0"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function GoogleReviewsSection() {
  return (
    <section
      id="google-reviews"
      className="
        w-full
        border-y
        border-slate-900
        bg-black
        py-16
        font-sans
        text-white
        md:py-24
      "
      aria-labelledby="reviews-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-8 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div
              className="mb-4 flex items-center gap-2 text-amber-400"
              aria-label={`Rated ${GOOGLE_RATING} out of 5`}
            >
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }, (_, index) => (
                  <StarIcon
                    key={index}
                    className="h-5 w-5 text-amber-400"
                  />
                ))}
              </div>

              <span className="ml-2 text-sm font-semibold text-white">
                {GOOGLE_RATING} out of 5 on Google
              </span>
            </div>

            <h2
              id="reviews-heading"
              className="
                mb-4
                text-3xl
                font-bold
                tracking-tight
                text-white
                sm:text-4xl
                lg:text-5xl
              "
            >
              What Drivers in Melbourne’s West Say
            </h2>

            <p className="max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Read feedback from customers who have used Mechanic Near You
              for mobile car servicing and repairs.
            </p>
          </div>

          {/* Google Rating */}
          <div className="flex items-center gap-4 self-start rounded-lg border border-slate-800 bg-[#111827] p-4 shadow-sm lg:self-auto">
            <GoogleLogo />

            <div>
              <div className="flex items-center gap-1">
                <span className="text-xl font-bold text-white">
                  {GOOGLE_RATING}
                </span>

                <span className="text-sm text-slate-500">/ 5</span>
              </div>

              <p className="text-xs font-medium text-slate-400">
                Based on {TOTAL_REVIEWS} Google reviews
              </p>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mb-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:mb-16 lg:grid-cols-5">
          {TRUST_BADGES.map((badge) => (
            <div
              key={badge}
              className="
                flex
                items-center
                justify-center
                gap-2
                rounded-md
                border
                border-slate-900
                bg-[#111827]/50
                px-4
                py-3
                text-center
              "
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"
              />

              <span className="text-xs font-medium tracking-wide text-slate-300 sm:text-sm">
                {badge}
              </span>
            </div>
          ))}
        </div>

        {/* Featured Reviews */}
        <div className="mb-12 grid grid-cols-1 gap-6 md:mb-16 md:grid-cols-3">
          {FEATURED_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="
                flex
                flex-col
                justify-between
                rounded-lg
                border
                border-slate-800
                bg-[#111827]
                p-6
                transition-colors
                duration-300
                hover:border-blue-600/40
                lg:p-8
              "
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div
                    className="flex gap-1 text-amber-400"
                    aria-label={`${review.rating} star rating`}
                  >
                    {Array.from(
                      { length: review.rating },
                      (_, index) => (
                        <StarIcon
                          key={index}
                          className="h-4 w-4"
                        />
                      )
                    )}
                  </div>

                  <GoogleLogo />
                </div>

                <p className="mb-6 text-sm italic leading-relaxed text-slate-200 sm:text-base">
                  {review.text}
                </p>
              </div>

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-800/60 pt-4">
                <div>
                  <h3 className="text-sm font-semibold tracking-wide text-white sm:text-base">
                    {review.author}
                  </h3>

                  <span className="mt-1 block text-xs text-slate-500">
                    {review.dateRelative}
                  </span>
                </div>

                <span className="shrink-0 text-xs font-medium text-emerald-400">
                  Google Review
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mx-auto mb-16 flex max-w-md flex-col items-center justify-center">
          <a
            href={GOOGLE_MAPS_URL_PRIMARY}
            target="_blank"
            rel="noopener noreferrer"
            className="
              w-full
              rounded
              bg-blue-600
              px-6
              py-3.5
              text-center
              text-sm
              font-semibold
              tracking-wide
              text-white
              transition-colors
              duration-300
              hover:bg-blue-700
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-blue-500
              focus-visible:ring-offset-2
              focus-visible:ring-offset-black
              sm:w-auto
              sm:text-base
            "
          >
            View All Google Reviews
          </a>
        </div>

        {/* Bottom Trust Strip */}
        <div className="border-t border-slate-900 pt-8 text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 sm:text-sm">
            Real Customer Feedback · Mechanic Near You
          </p>
        </div>
      </div>
    </section>
  );
}
