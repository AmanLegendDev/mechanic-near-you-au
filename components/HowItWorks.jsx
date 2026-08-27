import {
  CalendarCheck,
  CarFront,
  SearchCheck,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    icon: CalendarCheck,
    title: "Book A Service",
    desc: "Select your service and submit a booking request online.",
  },
  {
    icon: CarFront,
    title: "We Come To You",
    desc: "A professional mechanic travels directly to your location.",
  },
  {
    icon: SearchCheck,
    title: "Repair & Inspection",
    desc: "We diagnose, inspect and repair your vehicle professionally.",
  },
  {
    icon: CheckCircle2,
    title: "Job Completed",
    desc: "Your vehicle is repaired and ready to get back on the road.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative py-10"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="
          absolute
          right-0
          bottom-0
          h-96
          w-96
          bg-blue-500/10
          blur-[50px]
        "
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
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
            Simple Process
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
            How Our Service Works
          </h2>

          <p className="mt-5 text-zinc-400">
            Getting your vehicle repaired has never been easier.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-16 grid gap-8 lg:grid-cols-4">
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
                      left-[60%]
                      top-10
                      hidden
                      w-full
                      items-center
                      lg:flex
                    "
                  >
                    <ArrowRight
                      size={28}
                      className="text-blue-500/40"
                    />
                  </div>
                )}

                {/* Icon */}
                <div
                  className="
                    mx-auto
                    flex
                    h-20
                    w-20
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-blue-500/20
                    bg-blue-500/10
                    shadow-[0_0_35px_rgba(37,99,235,0.25)]
                  "
                >
                  <Icon
                    size={32}
                    aria-hidden="true"
                    className="text-blue-400"
                  />
                </div>

                {/* Content */}
                <div className="mt-6">
                  <span className="text-sm font-medium text-blue-300">
                    Step {index + 1}
                  </span>

                  <h3 className="mt-2 text-xl font-semibold text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-zinc-400">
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