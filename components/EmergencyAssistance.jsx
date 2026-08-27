import {
  Phone,
  ShieldAlert,
} from "lucide-react";

export default function EmergencyAssistance() {
  return (
    <section
      className="
        relative
        overflow-hidden
        py-20
      "
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="
          absolute
          left-1/2
          top-1/2
          h-[350px]
          w-[350px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-blue-600/10
          blur-[40px]
        "
      />

      <div
        className="
          mx-auto
          max-w-6xl
          px-6
          lg:px-8
        "
      >
        <div
          className="
            relative
            overflow-hidden
            rounded-[36px]
            border
            border-blue-500/20
            bg-gradient-to-br
            from-blue-500/10
            via-[#050816]
            to-black
            p-8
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
            <ShieldAlert
              size={16}
              aria-hidden="true"
            />

            Emergency Assistance
          </div>

          <div
            className="
              mt-8
              flex
              flex-col
              gap-10
              lg:flex-row
              lg:items-center
              lg:justify-between
            "
          >
            {/* Content */}
            <div className="max-w-2xl">
              <h2
                className="
                  text-4xl
                  font-bold
                  leading-tight
                  text-white
                  md:text-5xl
                "
              >
                Vehicle Breakdown?
                <br />
                We Come To You.
              </h2>

              <p
                className="
                  mt-6
                  text-lg
                  leading-relaxed
                  text-zinc-400
                "
              >
                Stranded at home, work or roadside?

                Our mobile mechanic service provides
                fast, professional assistance across
                Melbourne West to help get you back
                on the road quickly.
              </p>
            </div>

            {/* Call CTA */}
            <div
              className="
                flex
                flex-col
                gap-4
              "
            >
              <a
                href="tel:+61406396397"
                aria-label="Call Mobile Mechanic Now"
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-3
                  rounded-2xl
                  bg-blue-600
                  px-8
                  py-4
                  text-lg
                  font-semibold
                  text-white
                  transition-all
                  duration-300
                  hover:bg-blue-500
                  hover:shadow-[0_0_40px_rgba(37,99,235,0.4)]
                "
              >
                <Phone
                  size={20}
                  aria-hidden="true"
                />

                Call Now
              </a>

              <p
                className="
                  text-center
                  text-sm
                  text-zinc-500
                "
              >
                Fast response when available
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}