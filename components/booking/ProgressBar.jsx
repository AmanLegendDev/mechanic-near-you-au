import { Check } from "lucide-react";
import { cinzel } from "@/app/layout";
console.log("PROGRESS BAR LOADED");

export default function ProgressBar({ step }) {
  const steps = [
    "Vehicle",
    "Contact",
    "Service",
    "Location",
  ];

  return (
    <div className="mb-14">
      <div className="w-full h-4 bg-red-500 mb-10"></div>
      {/* Header */}

      <div className="mb-10 flex items-center justify-between">
        <div>
          <h2
            className={`${cinzel.className} text-3xl font-semibold tracking-wide text-white`}
          >
            Service Booking
          </h2>

          <p className="mt-2 text-sm text-slate-400 mb-2">
            Complete your booking in under 2 minutes
          </p>
        </div>

        <div className="rounded-full border border-blue-400/30 bg-blue-500/10 px-5 py-2 text-sm font-semibold text-blue-300 shadow-[0_0_20px_rgba(59,130,246,0.4)] backdrop-blur-md">
          Step {step} of 4
        </div>
      </div>

      {/* Progress Bar */}

      <div className="flex items-center">
        {steps.map((label, index) => {
          const current = index + 1;

          const active = step >= current;

          const completed = step > current;

          const currentStep = step === current;

          return (
            <div
              key={label}
              className="flex flex-1 items-center"
            >
              {/* Step */}

              <div className="flex flex-col items-center">
                <div
                  className={`
                    relative flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-500

                    ${
                      active
                        ? "border-cyan-300 bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 shadow-[0_0_35px_rgba(59,130,246,0.9)]"
                        : "border-slate-700 bg-[#111827]"
                    }
                  `}
                >
                  
                  {/* Animated Glow */}

                  {currentStep && (
  <>
    <div className="absolute -inset-2 rounded-full border border-cyan-400/40 animate-ping" />
    <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-xl" />
  </>
)}

                  {/* Outer Ring */}

                  {active && (
                    <div className="absolute -inset-1 rounded-full border border-blue-400/30" />
                  )}

                  {/* Content */}

                  <div className="relative z-10">
                    {completed ? (
                     <Check
  size={20}
  className="text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.9)]"
  strokeWidth={3.5}
/>
                    ) : (
                      <span className="text-sm font-bold text-white">
  {current}
</span>
                    )}
                  </div>
                </div>

                {/* Label */}

                <span
                  className={`
                    mt-4 text-sm font-semibold transition-all duration-300

                    ${
                      active
                        ? "text-blue-300 drop-shadow-[0_0_12px_rgba(59,130,246,0.9)]"
                        : "text-slate-500"
                    }
                  `}
                >
                  {label}
                </span>
              </div>

              {/* Connecting Line */}

              {index !== steps.length - 1 && (
                <div className="mx-4 flex-1 pt-6 ">
                  <div className="relative h-[8px] overflow-hidden rounded-full bg-slate-800">
  <div
  className={`
    absolute left-0 top-0 h-full rounded-full
    transition-all duration-700

    ${
      completed
        ? "w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 shadow-[0_0_20px_rgba(59,130,246,0.9)]"
        : "w-0"
    }
  `}
/>

                    {completed && (
                      <div className="absolute inset-0 bg-blue-400/30 blur-md" />
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

