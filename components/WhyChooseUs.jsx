import {
  MapPin,
  Clock3,
  Wrench,
  BadgeDollarSign,
  ShieldCheck,
  Siren,
} from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Mobile Service At Your Location",
    desc: "Our mechanics travel directly to your location, saving you time and hassle.",
  },
  {
    icon: Clock3,
    title: "Fast Response Time",
    desc: "Quick scheduling and rapid assistance when you need help most.",
  },
  {
    icon: Wrench,
    title: "Experienced Mechanics",
    desc: "Qualified professionals with extensive automotive repair experience.",
  },
  {
    icon: BadgeDollarSign,
    title: "Transparent Pricing",
    desc: "Clear upfront pricing with no hidden surprises.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Workmanship",
    desc: "Reliable repairs performed with attention to detail.",
  },
  {
    icon: Siren,
    title: "Emergency Assistance",
    desc: "Emergency support available when unexpected issues arise.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden py-10"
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
          bg-blue-600/10
          blur-[50px]
        "
      />

      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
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
            Why Choose Us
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
            Why Choose Mechanic Near You?
          </h2>

          <p className="mt-5 text-zinc-400">
            Fast, reliable and professional mobile mechanic services
            delivered directly to your location.
          </p>
        </div>

        {/* Features */}
        <div
          className="
            mt-14
            grid
            gap-6
            md:grid-cols-2
            xl:grid-cols-3
          "
        >
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-3xl
                  border
                  border-white/10
                  bg-zinc-900/50
                  p-7
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-blue-500/30
                "
              >
                <div className="relative">
                  <div
                    className="
                      inline-flex
                      rounded-2xl
                      bg-blue-500/10
                      p-4
                    "
                  >
                    <Icon
                      size={28}
                      aria-hidden="true"
                      className="text-blue-400"
                    />
                  </div>

                  <h3
                    className="
                      mt-5
                      text-xl
                      font-semibold
                      text-white
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      mt-3
                      leading-relaxed
                      text-zinc-400
                    "
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}