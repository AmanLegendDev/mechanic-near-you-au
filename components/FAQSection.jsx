"use client";

import { useState } from "react";
import {
  Plus,
  Minus,
} from "lucide-react";

export default function FAQSection() {

  const [openIndex,
    setOpenIndex] =
    useState(null);

  const faqs = [
    {
      question:
        "How quickly can a mechanic arrive?",
      answer:
        "Response times depend on location, traffic and availability. We always aim to provide assistance as quickly as possible and will communicate expected arrival times during booking.",
    },

    {
      question:
        "Do you provide roadside assistance?",
      answer:
        "Yes. We provide mobile mechanic and roadside support services for many common vehicle issues including batteries, diagnostics and breakdown assistance.",
    },

    {
      question:
        "Can I book a same-day appointment?",
      answer:
        "Same-day bookings are available subject to schedule availability. We recommend booking as early as possible for the best chance of securing your preferred time.",
    },

    {
      question:
        "What areas do you service?",
      answer:
        "We currently service Wyndham Vale, Werribee, Hoppers Crossing, Tarneit, Point Cook, Eynesbury and surrounding Melbourne West areas.",
    },

    {
      question:
        "Do you provide vehicle diagnostics?",
      answer:
        "es. We use professional diagnostic equipment to identify fault codes and accurately diagnose vehicle issues.",
    },

    {
      question:
        "What payment methods do you accept?",
      answer:
        "We accept major payment methods and provide transparent pricing before work begins.",
    },

    {
      question:
        "Do you service all vehicle makes?",
      answer:
        "We work on most major vehicle makes and models including petrol, diesel and hybrid vehicles.",
    },

    
  ];

  return (
    <section
      className="
        relative
        overflow-hidden
        py-24
      "
    >

      {/* Glow */}

      <div
        className="
          absolute
          left-0
          top-0
          h-80
          w-80
          rounded-full
          bg-blue-600/10
          blur-[140px]
        "
      />

      <div
        className="
          mx-auto
          max-w-5xl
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
            className="
              mt-6
              text-4xl
              font-bold
              text-white
              md:text-6xl
            "
          >
            Frequently Asked
            Questions
          </h2>

          <p
            className="
              mx-auto
              mt-6
              max-w-2xl
              text-zinc-400
            "
          >
            Everything you need
            to know about our
            mobile mechanic services.
          </p>

        </div>

        {/* FAQ List */}

        <div className="mt-16 space-y-4">

          {faqs
            .slice(0, 4)
            .map((faq, index) => (

            <div
              key={index}
              className="
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                backdrop-blur-xl
              "
            >

              <button
                onClick={() =>
                  setOpenIndex(
                    openIndex === index
                      ? null
                      : index
                  )
                }
                className="
                  flex
                  w-full
                  items-center
                  justify-between
                  p-6
                  text-left
                "
              >

                <h3
                  className="
                    pr-5
                    text-lg
                    font-semibold
                    text-white
                  "
                >
                  {faq.question}
                </h3>

                {openIndex === index ? (
                  <Minus
                    className="
                      text-blue-400
                    "
                    size={22}
                  />
                ) : (
                  <Plus
                    className="
                      text-blue-400
                    "
                    size={22}
                  />
                )}

              </button>

              {openIndex === index && (

                <div
                  className="
                    border-t
                    border-white/10
                    px-6
                    py-5
                  "
                >
                  <p
                    className="
                      leading-relaxed
                      text-zinc-400
                    "
                  >
                    {faq.answer}
                  </p>
                </div>

              )}

            </div>

          ))}

        </div>

      </div>

      {/* Remaining FAQs */}

<div className="mt-4 space-y-4">

  {faqs
    .slice(4)
    .map((faq, index) => {

      const actualIndex =
        index + 4;

      return (

        <div
          key={actualIndex}
          className="
            overflow-hidden
            rounded-3xl
            border
            border-white/10
            bg-white/[0.03]
            backdrop-blur-xl
          "
        >

          <button
            onClick={() =>
              setOpenIndex(
                openIndex === actualIndex
                  ? null
                  : actualIndex
              )
            }
            className="
              flex
              w-full
              items-center
              justify-between
              p-6
              text-left
            "
          >

            <h3
              className="
                pr-5
                text-lg
                font-semibold
                text-white
                
              "
            >
              {faq.question}
            </h3>

            {openIndex === actualIndex ? (
              <Minus
                className="
                  text-blue-400
                "
                size={22}
              />
            ) : (
              <Plus
                className="
                  text-blue-400
                "
                size={22}
              />
            )}

          </button>

          {openIndex === actualIndex && (

            <div
              className="
                border-t
                border-white/10
                px-6
                py-5
              "
            >
              <p
                className="
                  leading-relaxed
                  text-zinc-400
                "
              >
                {faq.answer}
              </p>
            </div>

          )}

        </div>

      );

    })}

</div>

{/* Still Need Help */}

<div
  className="
    relative
    mt-16
    overflow-hidden
    rounded-[32px]
    border
    border-blue-500/20
    bg-gradient-to-br
    from-blue-600/10
    via-black
    to-blue-600/5
    p-8
    text-center
    md:p-12
  "
>

  <div
    className="
      absolute
      left-1/2
      top-1/2
      h-[250px]
      w-[250px]
      -translate-x-1/2
      -translate-y-1/2
      rounded-full
      bg-blue-600/10
      blur-[120px]
    "
  />

  <div className="relative z-10">

    <h3
      className="
        text-3xl
        font-bold
        text-white
      "
    >
      Still Have Questions?
    </h3>

    <p
      className="
        mx-auto
        mt-4
        max-w-2xl
        text-zinc-400
      "
    >
      Our team is ready to help with
      bookings, roadside assistance,
      vehicle diagnostics and general
      service enquiries.
    </p>

    <div
      className="
        mt-8
        flex
        flex-col
        justify-center
        gap-4
        sm:flex-row
      "
    >

      <a
        href="tel:+61406396397"
        className="
          rounded-2xl
          bg-blue-600
          px-8
          py-4
          font-semibold
          text-white
          transition-all
          hover:bg-blue-500
          hover:shadow-[0_0_40px_rgba(37,99,235,0.4)]
        "
      >
        Call Now
      </a>

      <a
        href="mailto:info@mobilemechanic.com.au"
        className="
          rounded-2xl
          border
          border-white/10
          bg-white/5
          px-8
          py-4
          font-semibold
          text-white
          transition-all
          hover:bg-white/10
        "
      >
        Send Email
      </a>

    </div>

  </div>

</div>
    </section>
    
  );
}