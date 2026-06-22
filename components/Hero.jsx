"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { motion } from "framer-motion";
import Nav from "./Nav";
import { greatVibes } from "@/app/layout";
import { italianno } from "@/app/layout";
import { bebas } from "@/app/layout";
import { cinzel } from "@/app/layout";

export default function Hero() {
  return (
    <>
      <Nav />

      <section id="home" className="relative min-h-[90vh] md:min-h-screen overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-[40%_center] md:bg-center"
          style={{
            backgroundImage: "url('/hero-bg.jpg')",
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30 md:bg-black/40" />

        {/* Blue Glow */}
        <div className="absolute left-[-120px] top-[-120px] h-[300px] w-[300px] rounded-full bg-blue-500/5 blur-[120px]" />

        {/* Content */}
        <div className="relative z-10 mx-auto flex min-h-[70vh] md:min-h-screen max-w-7xl items-start pt-20 px-4 lg:px-8 pb-4 md:pb-20">
          <div className="max-w-3xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="
                inline-flex
                items-center
                rounded-full
                border
                border-blue-500/30
                bg-blue-500/10
                mt-10
                px-4
                py-2
                text-[10px]
                md:text-[11px]
                font-semibold
                tracking-[0.25em]
                text-blue-300
                backdrop-blur-xl
              "
            >
              MOBILE MECHANIC SERVICES
            </motion.div>

            {/* Heading */}
           <motion.h1
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.1 }}
  className="
    mt-3
    text-3xl
    font-bold
    leading-[0.95]
    tracking-tight
    text-white
    sm:text-5xl
    lg:text-6xl
  "
>
  MOBILE MECHANIC

  <span className="block text-blue-400">
    AT YOUR
  </span>

  DOORSTEP
</motion.h1>
            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="
                mt-3
                max-w-xl
                text-sm
                leading-6
                text-zinc-200
                sm:text-base
                lg:text-lg
              "
            >
              Fast, reliable mobile mechanic services delivered directly to your home, workplace or roadside location.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-5 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                href="/book-service"
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                  rounded-full
                  bg-blue-600
                  px-6
                  py-3
                  font-semibold
                  text-white
                  transition-all
                  duration-300
                  hover:bg-blue-500
                  hover:shadow-[0_0_40px_rgba(37,99,235,0.45)]
                "
              >
                Book Service
                <ArrowRight size={18} />
              </Link>

              <Link
                href="tel:+61406396397"
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                  rounded-full
                  border
                  border-white/10
                  bg-white/5
                  px-6
                  py-3
                  font-semibold
                  text-white
                  backdrop-blur-xl
                "
              >
                <Phone size={18} />
                Call Now
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Bottom Services Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="
            absolute
            bottom-0
            md:absolute
            md:bottom-0
            left-0
            z-20
            -mt-2
            w-full
            bg-black/95
            border-t
            border-white/5
           
            md:mt-0
          "
        >
          <div
            className="
              mx-auto
              max-w-7xl
              grid
              grid-cols-2
              md:grid-cols-4
            "
          >
            {/* Service */}
            <div className="py-3 text-center">
              <p
                className={`${cinzel.className} text-blue-400/70 text-xl md:text-2xl`}
              >
                Service
              </p>

              <h3
                className={`${cinzel.className} text-white text-xl md:text-2xl `}
              >
                Car Servicing
              </h3>
            </div>

            {/* Repairs */}
            <div className="py-3 text-center">
              <p
                className={`${cinzel.className} text-blue-400 text-xl md:text-2xl`}
              >
                Repairs
              </p>

              <h3
                className={`${cinzel.className} text-white text-xl md:text-2xl`}
              >
                Fault Check
              </h3>
            </div>

            {/* Electrical */}
            <div className="py-3 text-center  ">
              <p
                className={`${cinzel.className}  text-lg md:text-2xl tracking-wider text-blue-400/70`}
              >
                Electrical
              </p>

              <h3
                className={`${cinzel.className} line-clamp-1 text-lg md:text-2xl tracking-wider text-white`}
              >
                Battery Replace
              </h3>
            </div>

            {/* Emergency */}
            <div className="py-3 text-center">
              <p
                className={`${cinzel.className} text-base md:text-xl text-blue-400/70`}
              >
                Emergency
              </p>

              <h3
                className={`${cinzel.className} text-base md:text-xl text-white`}
              >
                Roadside Assistance
              </h3>
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}