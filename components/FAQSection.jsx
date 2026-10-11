
"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question:
      "Can you service my car without affecting the manufacturer’s warranty?",
    answer:
      "Yes. We can carry out servicing in line with the manufacturer’s service requirements using quality parts and quality engine oil where appropriate. If your vehicle is still covered by a manufacturer’s warranty, let us know when booking so we can discuss the required service and ensure the correct maintenance is completed.",
  },
  {
    question: "Do you provide logbook servicing?",
    answer:
      "Yes. We provide logbook servicing for most makes and models according to the manufacturer’s recommended service schedule. During a logbook service, we inspect important components, replace required filters and fluids, and carry out routine maintenance.",
  },
  {
    question: "Can you come to my home or workplace?",
    answer:
      "Yes. Our mobile mechanic service is designed for your convenience. We come to your home, workplace, or another suitable location to complete servicing, repairs, battery replacements, and diagnostics.",
  },
  {
    question: "Do I need to tow my car if it won’t start?",
    answer:
      "Not always. We can come to your location and inspect the problem on-site. Many no-start issues, such as flat batteries or starter faults, can often be diagnosed and repaired where the vehicle is parked.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept a variety of payment methods for your convenience, including cash, major debit and credit cards, bank transfer, and other available electronic payment options.",
  },
  {
    question: "Can you clear my check engine light?",
    answer:
      "Yes. We can diagnose the reason your check engine light has come on using professional diagnostic equipment. Once the underlying issue is resolved, we can clear the fault codes.",
  },
  {
    question: "Do you diagnose electrical faults?",
    answer:
      "Yes. We diagnose a wide range of automotive electrical faults, including battery problems, charging system faults, wiring issues, sensors, and starting problems.",
  },
  {
    question: "Can you replace alternators and starter motors?",
    answer:
      "Yes. We replace faulty alternators and starter motors for most makes and models after carrying out appropriate testing to confirm the fault.",
  },
  {
    question: "Do you replace spark plugs and ignition coils?",
    answer:
      "Yes. We replace worn spark plugs and faulty ignition coils on most petrol vehicles to ensure smooth engine performance and fuel efficiency.",
  },
  {
    question: "Can you replace radiators, hoses, and thermostats?",
    answer:
      "Yes. We repair and replace cooling system components to help prevent engine overheating and potential engine damage.",
  },
  {
    question: "Do you repair cooling system problems and overheating issues?",
    answer:
      "Yes. We diagnose and repair common cooling system faults, including coolant leaks, thermostat failures, radiator issues, and water pump problems.",
  },
  {
    question: "Can you replace drive belts and serpentine belts?",
    answer:
      "Yes. We replace worn or damaged drive belts and serpentine belts before they fail completely to help avoid unexpected breakdowns.",
  },
  {
    question: "Can you replace engine mounts and suspension bushes?",
    answer:
      "Yes. We replace worn engine mounts, suspension bushes, and other suspension components that affect vehicle comfort and handling.",
  },
  {
    question: "Do you repair steering and suspension problems?",
    answer:
      "Yes. We diagnose and repair a wide range of steering and suspension faults, including knocking noises, vibration, and poor handling.",
  },
  {
    question: "Can you replace wheel bearings and CV shafts?",
    answer:
      "Yes. We replace worn wheel bearings and damaged CV shafts on many makes and models using quality replacement parts.",
  },
  {
    question: "Do you replace brake pads, brake rotors, and brake fluid?",
    answer:
      "Yes. We provide complete brake servicing, including brake pad and rotor replacement, brake fluid flushing, and system diagnosis.",
  },
  {
    question: "Can you perform pre-purchase vehicle inspections?",
    answer:
      "Yes. We provide pre-purchase vehicle inspections to help you make informed decisions, checking important mechanical components for visible faults.",
  },
  {
    question: "Do you offer fleet servicing for businesses?",
    answer:
      "Yes. We provide servicing and repairs for business fleets and work vehicles at your location to minimise downtime.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex((currentIndex) =>
      currentIndex === index ? null : index
    );
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden py-24"
    >
      {/* Background Glow */}
      <div
        className="
          pointer-events-none
          absolute
          left-0
          top-0
          h-80
          w-80
          rounded-full
          bg-blue-600/10
          blur-[40px]
        "
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <span
            className="
              inline-flex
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
            FAQ
          </span>

          <h2
            id="faq-heading"
            className="
              mt-6
              text-4xl
              font-bold
              text-white
              md:text-6xl
            "
          >
            Frequently Asked Questions
          </h2>

          <p
            className="
              mx-auto
              mt-6
              max-w-2xl
              leading-relaxed
              text-zinc-400
            "
          >
            Everything you need to know about our mobile mechanic
            services.
          </p>
        </div>

        {/* FAQ List */}
        <div className="mt-16 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <div
                key={faq.question}
                className="
                  overflow-hidden
                  rounded-3xl
                  border
                  border-white/10
                  bg-zinc-900/50
                  transition-colors
                  duration-300
                  hover:border-white/20
                "
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => toggleFAQ(index)}
                  className="
                    flex
                    min-h-[88px]
                    w-full
                    items-center
                    justify-between
                    gap-4
                    p-6
                    text-left
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-inset
                    focus-visible:ring-blue-400
                  "
                >
                  <h3
                    className="
                      flex-1
                      pr-2
                      text-base
                      font-semibold
                      leading-relaxed
                      text-white
                      md:text-lg
                    "
                  >
                    {faq.question}
                  </h3>

                  {isOpen ? (
                    <Minus
                      size={22}
                      aria-hidden="true"
                      className="shrink-0 text-blue-400"
                    />
                  ) : (
                    <Plus
                      size={22}
                      aria-hidden="true"
                      className="shrink-0 text-blue-400"
                    />
                  )}
                </button>

                {isOpen && (
                  <div
                    id={answerId}
                    className="
                      border-t
                      border-white/10
                      px-6
                      py-5
                    "
                  >
                    <p className="leading-7 text-zinc-400">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
