
import {
  MessageCircle,
  CalendarCheck,
  CarFront,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    icon: MessageCircle,
    title: "Tell Us What's Wrong",
    desc: "Call or book online with your car details, suburb and a description of the problem.",
  },
  {
    icon: CalendarCheck,
    title: "Get Your Price and Time",
    desc: "We confirm the price and arrange a suitable time before the mechanic sets off.",
  },
  {
    icon: CarFront,
    title: "We Come to You",
    desc: "We come to your home, workplace or a suitable roadside location while you get on with your day.",
  },
  {
    icon: CheckCircle2,
    title: "We Show You What We Did",
    desc: "We explain what was fixed, what we checked and anything you should keep an eye on.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative overflow-hidden py-20 md:py-24"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          bottom-0
          right-0
          h-96
          w-96
          rounded-full
          bg-blue-500/10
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
            Simple Process
          </span>

          <h2
            id="how-it-works-heading"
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
            How Our Mobile Mechanic Service Works
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-zinc-400">
            Getting help with your car is straightforward. Tell us what is
            wrong, confirm the price and time, and we will come to you.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="relative text-center"
              >
                {/* Connector */}
                {index < steps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="
                      absolute
                      left-[62%]
                      top-10
                      hidden
                      w-full
                      items-center
                      lg:flex
                    "
                  >
                    <ArrowRight
                      size={26}
                      className="text-blue-500/40"
                    />
                  </div>
                )}

                {/* Icon */}
                <div
                  className="
                    relative
                    z-10
                    mx-auto
                    flex
                    h-20
                    w-20
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-blue-500/20
                    bg-zinc-950
                    shadow-[0_0_35px_rgba(37,99,235,0.20)]
                  "
                >
                  <Icon
                    size={30}
                    aria-hidden="true"
                    className="text-blue-400"
                  />
                </div>

                {/* Content */}
                <div className="mt-6">
                  <span className="text-sm font-semibold text-blue-300">
                    Step {index + 1}
                  </span>

                  <h3 className="mt-2 text-lg font-semibold leading-snug text-white md:text-xl">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-400 md:text-base">
                    {step.desc}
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
