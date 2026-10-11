
import {
  BadgeDollarSign,
  SearchCheck,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: BadgeDollarSign,
    title: "Know the Price Before We Start",
    desc: "We confirm the price before work begins. If we find another issue, we explain it and provide a price before doing any additional work.",
  },
  {
    icon: SearchCheck,
    title: "We Find the Cause, Not Just the Symptom",
    desc: "A car that will not start is not always a dead battery. We check the relevant components before recommending a repair.",
  },
  {
    icon: CheckCircle2,
    title: "Honest Advice About What Can Wait",
    desc: "We explain what needs attention now, what can wait until your next service, and what does not need replacing.",
  },
  {
    icon: MessageCircle,
    title: "Speak Directly to a Mechanic",
    desc: "Call 0406 396 397 to discuss your car problem with a mechanic, without having to explain it repeatedly to a call centre.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="relative overflow-hidden py-20 md:py-24"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          left-0
          top-0
          h-96
          w-96
          rounded-full
          bg-blue-600/10
          blur-[70px]
        "
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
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
              font-medium
              text-blue-300
            "
          >
            Why Choose Us
          </span>

          <h2
            id="why-us-heading"
            className="
              mt-6
              text-3xl
              font-bold
              leading-tight
              text-white
              sm:text-4xl
              md:text-5xl
            "
          >
            Why Drivers in Melbourne’s West Call Us Back
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-zinc-400">
            Car trouble is stressful enough. We make getting help simpler
            with clear pricing, careful diagnosis and straightforward advice.
          </p>
        </div>

        {/* Features */}
        <div
          className="
            mt-12
            grid
            gap-6
            sm:grid-cols-2
            xl:mt-14
            xl:grid-cols-4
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
                  hover:-translate-y-1
                  hover:border-blue-500/30
                "
              >
                <div
                  className="
                    inline-flex
                    rounded-2xl
                    border
                    border-blue-500/10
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
                    leading-snug
                    text-white
                  "
                >
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-zinc-400">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
