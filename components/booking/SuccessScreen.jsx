export default function SuccessScreen({
bookingId,
}) {
return ( <div className="py-10">

  <div className="mx-auto max-w-2xl text-center">

    {/* Success Icon */}

    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-green-500/30 bg-green-500/10">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-12 w-12 text-green-400"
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

    {/* Heading */}

    <h2 className="mt-8 text-4xl font-bold">
      Booking Submitted
    </h2>

    <p className="mt-4 text-lg text-slate-400">
      Thank you for choosing us.
      Your booking request has been
      received successfully.
    </p>

    {/* Booking ID */}

    <div className="mt-8 rounded-3xl border border-blue-500/20 bg-blue-500/10 p-6">

      <p className="text-sm text-slate-400">
        Booking Reference
      </p>

      <p className="mt-2 text-2xl font-bold text-blue-400">
        {bookingId}
      </p>

    </div>

    {/* Next Steps */}

    <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6 text-left">

      <h3 className="mb-5 text-lg font-semibold">
        What Happens Next?
      </h3>

      <div className="space-y-4">

        <div className="flex gap-3">
          <div className="mt-1 h-2.5 w-2.5 rounded-full bg-blue-500" />
          <p className="text-slate-300">
            Our team will review your
            booking details.
          </p>
        </div>

        <div className="flex gap-3">
          <div className="mt-1 h-2.5 w-2.5 rounded-full bg-blue-500" />
          <p className="text-slate-300">
            A mechanic will contact you
            shortly to confirm the job.
          </p>
        </div>

        <div className="flex gap-3">
          <div className="mt-1 h-2.5 w-2.5 rounded-full bg-blue-500" />
          <p className="text-slate-300">
            We'll arrange a suitable
            time and location.
          </p>
        </div>

      </div>

    </div>

    {/* Buttons */}

    <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">

      <a
        href="/"
        className="rounded-2xl border border-white/10 px-6 py-4 text-center font-medium transition hover:border-white/20"
      >
        Back To Home
      </a>

      <a
        href="/book-service"
        className="rounded-2xl bg-blue-600 px-6 py-4 text-center font-semibold transition hover:bg-blue-500"
      >
        Book Another Service
      </a>

    </div>

  </div>
</div>


);
}
