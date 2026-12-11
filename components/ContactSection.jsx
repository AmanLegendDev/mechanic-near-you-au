import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
} from "lucide-react";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="
        relative
        overflow-hidden
        py-24
      "
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="
          absolute
          left-0
          top-0
          h-96
          w-96
          bg-blue-500/10
          blur-[40px]
        "
      />

      <div
        aria-hidden="true"
        className="
          absolute
          right-0
          bottom-0
          h-96
          w-96
          bg-blue-500/10
          blur-[40px]
        "
      />

      <div
        className="
          mx-auto
          max-w-7xl
          px-6
          lg:px-8
        "
      >
        {/* Header */}
        <div className="text-center">
          <span
            className="
              inline-flex
              rounded-full
              border
              border-blue-500/20
              bg-blue-500/10
              px-4
              py-2
              text-sm
              text-blue-300
            "
          >
            Contact Us
          </span>

          <h2
            className="
              mt-6
              text-4xl
              font-bold
              text-white
              md:text-5xl
            "
          >
            Need Help With
            Your Vehicle?
          </h2>

          <p
            className="
              mx-auto
              mt-5
              max-w-2xl
              text-zinc-400
            "
          >
            Contact our mobile mechanic
            team for bookings, roadside
            assistance, diagnostics and
            general enquiries.
          </p>
        </div>

        {/* Contact Cards */}
        <div
          className="
            mt-16
            grid
            gap-6
            md:grid-cols-3
          "
        >
          {/* Phone */}
          <a
            href="tel:+61406396397"
            aria-label="Call Mechanic Near You"
            className="
              group
              rounded-[32px]
              border
              border-white/10
              bg-zinc-900/50
              p-8
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-blue-500/30
            "
          >
            <div
              className="
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-2xl
                bg-blue-500/10
                text-blue-400
              "
            >
              <Phone
                size={26}
                aria-hidden="true"
              />
            </div>

            <h3
              className="
                mt-6
                text-xl
                font-bold
                text-white
              "
            >
              Call Us
            </h3>

            <p
              className="
                mt-3
                text-zinc-400
              "
            >
              Speak directly with
              our mechanic.
            </p>

            <div
              className="
                mt-6
                flex
                items-center
                gap-2
                text-blue-400
              "
            >
              +61 406 396 397

              <ArrowRight
                size={18}
                aria-hidden="true"
                className="
                  transition-transform
                  duration-300
                  group-hover:translate-x-2
                "
              />
            </div>
          </a>

          {/* Email */}
          <a
            href="mailto:support@mechanicnearyou.com.au"
            aria-label="Email Mechanic Near You"
            className="
              group
              rounded-[32px]
              border
              border-white/10
              bg-zinc-900/50
              p-8
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-blue-500/30
            "
          >
            <div
              className="
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-2xl
                bg-blue-500/10
                text-blue-400
              "
            >
              <Mail
                size={26}
                aria-hidden="true"
              />
            </div>

            <h3
              className="
                mt-6
                text-xl
                font-bold
                text-white
              "
            >
              Email Us
            </h3>

            <p
              className="
                mt-3
                text-zinc-400
              "
            >
              Send us your enquiry
              anytime.
            </p>

            <div
              className="
                mt-6
                flex
                items-center
                gap-2
                break-all
                text-blue-400
              "
            >
              support@mechanicnearyou.com.au

              <ArrowRight
                size={18}
                aria-hidden="true"
                className="
                  shrink-0
                  transition-transform
                  duration-300
                  group-hover:translate-x-2
                "
              />
            </div>
          </a>

          {/* Service Area */}
          <div
            className="
              rounded-[32px]
              border
              border-white/10
              bg-zinc-900/50
              p-8
            "
          >
            <div
              className="
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-2xl
                bg-blue-500/10
                text-blue-400
              "
            >
              <MapPin
                size={26}
                aria-hidden="true"
              />
            </div>

            <h3
              className="
                mt-6
                text-xl
                font-bold
                text-white
              "
            >
              Service Areas
            </h3>

            <p
              className="
                mt-3
                text-zinc-400
              "
            >
              Wyndham Vale, Werribee, Hoppers Crossing, Tarneit,
              Truganina, Point Cook, Manor Lakes, Laverton,
              Altona, Melton, Lara, Geelong and more.{" "}
              <Link
                href="/locations"
                className="text-blue-400 underline-offset-4 hover:underline"
              >
                See all suburbs we cover
              </Link>
            </p>

            <div
              className="
                mt-6
                text-blue-400
              "
            >
              Mobile Service Coverage
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}