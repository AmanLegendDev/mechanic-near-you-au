"use client";

import { useState } from "react";
import {
  Plus,
  Minus,
} from "lucide-react";

const faqs = [
    {
      question:
        "How quickly can a mechanic arrive?",
      answer:
        "Response times depend on location, traffic and availability. We always aim to provide assistance as quickly as possible."
    },

    {
      question:
        "Do you provide roadside assistance?",
      answer:
        "Yes. We provide mobile mechanic and roadside support services for many common vehicle issues."
    },

    {
      question:
        "Can I book a same-day appointment?",
      answer:
        "Same-day bookings are available subject to schedule availability."
    },

    {
      question:
        "What areas do you service?",
      answer:
        "We currently service Wyndham Vale, Werribee, Hoppers Crossing, Tarneit, Point Cook and Eynesbury."
    },

    {
      question:
        "Do you provide vehicle diagnostics?",
      answer:
        "Yes. We use professional diagnostic equipment to identify fault codes and accurately diagnose vehicle issues."
    },

    {
      question:
        "What payment methods do you accept?",
      answer:
        "We accept major payment methods and provide transparent pricing."
    },

    {
      question:
        "Do you service all vehicle makes?",
      answer:
        "We work on most major vehicle makes and models including petrol, diesel and hybrid vehicles."
    }
  ];

export default function FAQSection() {

  const [openIndex,
    setOpenIndex] =
    useState(null);

  

  return (
    <section id="faq"
      className="
        relative
        overflow-hidden
        py-24
      "
    >

      <div
        className="
          absolute
          left-0
          top-0
          h-80
          w-80
          rounded-full
          bg-blue-600/10
          blur-[40px]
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

        <div className="mt-16 space-y-4">          {faqs.map((faq, index) => (

            <div
              key={index}
              className="
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-zinc-900/50
               
              "
            >

              <button
              aria-expanded={openIndex === index}
                onClick={() =>
                  setOpenIndex(
                    openIndex === index
                      ? null
                      : index
                  )
                }
                className="
                  flex
                  min-h-[88px]
                  w-full
                  items-center
                  justify-between
                  p-6
                  text-left
                "
              >

                <h3
                  className="
                    flex-1
                    pr-5
                    text-lg
                    font-semibold
                    leading-relaxed
                    text-white
                  "
                >
                  {faq.question}
                </h3>

                {openIndex === index ? (

                  <Minus
                    size={22}
                    className="
                      shrink-0
                      text-blue-400
                    "
                  />

                ) : (

                  <Plus
                    size={22}
                    className="
                      shrink-0
                      text-blue-400
                    "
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

    </section>
  );
}