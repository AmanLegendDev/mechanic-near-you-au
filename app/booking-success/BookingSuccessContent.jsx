"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
export default function SuccessScreen({
  
}) {
  const searchParams =
    useSearchParams();

  const bookingId =
    searchParams.get("id");



  return (

    <div
      className="
        relative
        overflow-hidden
        py-12
      "
    >

      {/* Background Glow */}

      <div
        className="
          absolute
          left-1/2
          top-20
          h-[350px]
          w-[350px]
          -translate-x-1/2
          rounded-full
          bg-green-500/10
          blur-[140px]
        "
      />

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-4xl
        "
      >

        <div
          className="
            overflow-hidden
            rounded-[36px]
            border
            border-white/10
            bg-gradient-to-b
            from-white/[0.04]
            to-white/[0.02]
            p-8
            backdrop-blur-xl
            md:p-14
          "
        >

          {/* Success Icon */}

          <div
            className="
              mx-auto
              flex
              h-28
              w-28
              items-center
              justify-center
              rounded-full
              border
              border-green-500/30
              bg-green-500/10
              shadow-[0_0_60px_rgba(34,197,94,0.25)]
            "
          >

            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="
                h-14
                w-14
                text-green-400
              "
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>

          </div>

          {/* Badge */}

          <div className="mt-8 text-center">

            <span
              className="
                inline-flex
                rounded-full
                border
                border-green-500/20
                bg-green-500/10
                px-5
                py-2
                text-sm
                font-medium
                text-green-300
              "
            >
              Booking Submitted Successfully
            </span>

          </div>

          {/* Heading */}

          <h1
            className="
              mt-8
              text-center
              text-4xl
              font-bold
              text-white
              md:text-6xl
            "
          >
            Thank You For
            <br />
            Your Booking
          </h1>

          <p
            className="
              mx-auto
              mt-6
              max-w-2xl
              text-center
              text-lg
              leading-relaxed
              text-slate-400
            "
          >
            Your booking request has been
            successfully received and is now
            being reviewed by our team.

            We will contact you shortly to
            confirm your service details and
            arrange the next steps.
          </p>

          {/* Booking Reference */}

          <div
            className="
              mx-auto
              mt-12
              max-w-xl
              rounded-[28px]
              border
              border-blue-500/20
              bg-blue-500/10
              p-8
              text-center
            "
          >

            <p
              className="
                text-sm
                uppercase
                tracking-[0.2em]
                text-blue-300
              "
            >
              Booking Reference
            </p>

            <h2
              className="
                mt-4
                break-all
                text-3xl
                font-bold
                text-blue-400
                md:text-4xl
              "
            >
              {bookingId}
            </h2>

            <p
              className="
                mt-4
                text-sm
                text-slate-400
              "
            >
              Please save this reference
              number for future enquiries.
            </p>

          </div>          {/* What Happens Next */}

          <div
            className="
              mt-10
              rounded-[28px]
              border
              border-white/10
              bg-white/[0.03]
              p-8
            "
          >

            <h3
              className="
                text-2xl
                font-bold
                text-white
              "
            >
              What Happens Next?
            </h3>

            <div className="mt-8 space-y-8">

              <div className="flex gap-5">

                <div
                  className="
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    bg-blue-500/10
                    font-bold
                    text-blue-400
                  "
                >
                  1
                </div>

                <div>

                  <h4
                    className="
                      font-semibold
                      text-white
                    "
                  >
                    Booking Received
                  </h4>

                  <p
                    className="
                      mt-2
                      text-slate-400
                    "
                  >
                    Your booking request
                    has been successfully
                    received in our system.
                  </p>

                </div>

              </div>

              <div className="flex gap-5">

                <div
                  className="
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    bg-blue-500/10
                    font-bold
                    text-blue-400
                  "
                >
                  2
                </div>

                <div>

                  <h4
                    className="
                      font-semibold
                      text-white
                    "
                  >
                    Booking Review
                  </h4>

                  <p
                    className="
                      mt-2
                      text-slate-400
                    "
                  >
                    Our team reviews your
                    vehicle information and
                    service requirements.
                  </p>

                </div>

              </div>

              <div className="flex gap-5">

                <div
                  className="
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    bg-blue-500/10
                    font-bold
                    text-blue-400
                  "
                >
                  3
                </div>

                <div>

                  <h4
                    className="
                      font-semibold
                      text-white
                    "
                  >
                    Mechanic Contact
                  </h4>

                  <p
                    className="
                      mt-2
                      text-slate-400
                    "
                  >
                    We will contact you
                    shortly to confirm
                    availability and timing.
                  </p>

                </div>

              </div>

              <div className="flex gap-5">

                <div
                  className="
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    bg-green-500/10
                    font-bold
                    text-green-400
                  "
                >
                  4
                </div>

                <div>

                  <h4
                    className="
                      font-semibold
                      text-white
                    "
                  >
                    Service Confirmed
                  </h4>

                  <p
                    className="
                      mt-2
                      text-slate-400
                    "
                  >
                    Your booking is confirmed
                    and a mechanic will arrive
                    at the scheduled location.
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* Contact Card */}

          <div
            className="
              mt-10
              rounded-[28px]
              border
              border-blue-500/20
              bg-blue-500/10
              p-8
              text-center
            "
          >

            <h3
              className="
                text-2xl
                font-bold
                text-white
              "
            >
              Need Immediate Assistance?
            </h3>

            <p
              className="
                mt-4
                text-slate-300
              "
            >
              For urgent enquiries or
              roadside assistance,
              contact us directly.
            </p>

            <a
              href="tel:+61406396397"
              className="
                mt-6
                inline-flex
                rounded-2xl
                bg-blue-600
                px-8
                py-4
                font-semibold
                text-white
                transition-all
                hover:bg-blue-500
              "
            >
              Call +61 406 396 397
            </a>

          </div>

          {/* Buttons */}

          <div
            className="
              mt-10
              flex
              flex-col
              gap-4
              sm:flex-row
              sm:justify-center
            "
          >

            <Link
              href="/"
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/[0.03]
                px-8
                py-4
                text-center
                font-medium
                text-white
                transition-all
                hover:bg-white/[0.06]
              "
            >
              Back To Home
            </Link>

            <Link
              href="/book-service"
              className="
                rounded-2xl
                bg-blue-600
                px-8
                py-4
                text-center
                font-semibold
                text-white
                transition-all
                hover:bg-blue-500
              "
            >
              Book Another Service
            </Link>

          </div>

        </div>

      </div>

    </div>

  );

}