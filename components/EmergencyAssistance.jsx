
import Link from "next/link";
import {
  Phone,
  ShieldAlert,
  ArrowRight,
} from "lucide-react";

export default function EmergencyAssistance() {
  return (
    <section
      id="emergency-assistance"
      aria-labelledby="emergency-heading"
      className="relative overflow-hidden py-16 md:py-20"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[350px]
          w-[350px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-blue-600/10
          blur-[50px]
        "
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div
          className="
            relative
            overflow-hidden
            rounded-[32px]
            border
            border-blue-500/20
            bg-gradient-to-br
            from-blue-500/10
            via-[#050816]
            to-black
            p-7
            sm:p-9
            md:p-12
          "
        >
          {/* Badge */}
          <div
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-blue-500/20
              bg-blue-500/10
              px-5
              py-2
              text-sm
              font-medium
              text-blue-300
            "
          >
            <ShieldAlert size={16} aria-hidden="true" />
            Need Help With Your Car?
          </div>

          <div
            className="
              mt-8
              flex
              flex-col
              gap-8
              lg:flex-row
              lg:items-center
              lg:justify-between
              lg:gap-12
            "
          >
            {/* Content */}
            <div className="max-w-2xl">
              <h2
                id="emergency-heading"
                className="
                  text-3xl
                  font-bold
                  leading-tight
                  text-white
                  sm:text-4xl
                  md:text-5xl
                "
              >
                Stranded With a Car Problem?
                <br className="hidden sm:block" /> We Come to You.
              </h2>

              <p className="mt-6 text-base leading-7 text-zinc-400 md:text-lg">
                Car trouble at home, work or roadside can disrupt your day.
                Mechanic Near You provides mobile servicing and repairs
                across Melbourne’s west. Call to discuss the problem and
                check appointment availability.
              </p>

              <p className="mt-4 text-sm leading-6 text-zinc-400">
                We confirm the price and arrange a suitable time before
                work begins.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex w-full flex-col gap-4 lg:w-auto lg:min-w-[220px]">
              <a
                href="tel:+61406396397"
                aria-label="Call Mechanic Near You on 0406 396 397"
                className="
                  inline-flex
                  min-h-14
                  items-center
                  justify-center
                  gap-3
                  rounded-2xl
                  bg-blue-600
                  px-7
                  py-4
                  text-base
                  font-semibold
                  text-white
                  transition-all
                  duration-300
                  hover:bg-blue-500
                  hover:shadow-[0_0_30px_rgba(37,99,235,0.30)]
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-blue-400
                  focus-visible:ring-offset-2
                  focus-visible:ring-offset-black
                "
              >
                <Phone size={20} aria-hidden="true" />
                Call 0406 396 397
              </a>

              <Link
                href="/book-service"
                className="
                  inline-flex
                  min-h-14
                  items-center
                  justify-center
                  gap-2
                  rounded-2xl
                  border
                  border-white/15
                  bg-white/5
                  px-7
                  py-4
                  text-base
                  font-semibold
                  text-white
                  transition-colors
                  duration-300
                  hover:border-blue-400/40
                  hover:bg-blue-500/10
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-blue-400
                "
              >
                Book a Service
                <ArrowRight size={18} aria-hidden="true" />
              </Link>

              <p className="text-center text-xs leading-5 text-zinc-400">
                Appointment availability depends on bookings and parts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
