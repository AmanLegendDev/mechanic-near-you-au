"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function FeaturedServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await fetch("/api/services");
      const data = await res.json();

      if (data.success) {
        setServices(
          data.services.filter((service) => service.featured)
        );
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-black py-24"
    >
      {/* Background Effects */}

      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-blue-600/10 blur-[150px]" />

      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-blue-600/10 blur-[150px]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.12),transparent_65%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl text-center"
        >
          <div
            className="
            inline-flex
            items-center
            rounded-full
            border
            border-blue-500/30
            bg-blue-500/10
            px-5
            py-2
            text-xs
            font-semibold
            tracking-[0.25em]
            text-blue-300
            backdrop-blur-md
          "
          >
            FEATURED SERVICES
          </div>

          <h2 className="mt-5 text-4xl font-bold text-white md:text-6xl">
            Professional Automotive Services
          </h2>

          <div className="mx-auto mt-5 h-px w-32 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />

          <p className="mx-auto mt-5 max-w-2xl text-zinc-400 md:text-lg">
            From routine maintenance to advanced diagnostics,
            we deliver professional automotive solutions with
            reliability, precision and care.
          </p>
        </motion.div>

        {/* Loading */}

        {loading ? (
          <div className="mt-12 text-center text-zinc-400">
            Loading Services...
          </div>
        ) : (
          <div
            className="
            mt-10
            grid
            gap-6
            md:mt-12
            md:grid-cols-2
            xl:grid-cols-3
          "
          >
            {services.map((service, index) => (
              <motion.div
                key={service._id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                className="
                group
                relative
                flex
                h-[400px]
                flex-col
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                backdrop-blur-xl
                transition-all
                duration-500
                hover:-translate-y-2
                hover:border-blue-500/40
                hover:shadow-[0_25px_60px_rgba(37,99,235,0.25)]
              "
              >
                {/* Hover Glow */}

                <div
                  className="
                  pointer-events-none
                  absolute
                  inset-0
                  rounded-3xl
                  bg-gradient-to-b
                  from-blue-500/10
                  to-transparent
                  opacity-0
                  transition-opacity
                  duration-500
                  group-hover:opacity-100
                "
                />

                {/* Image */}

                <div className="relative h-[210px] overflow-hidden">
                  <div
                    className="
                    absolute
                    left-4
                    top-4
                    z-20
                    rounded-full
                    border
                    border-blue-400/30
                    bg-blue-500/15
                    px-4
                    py-1.5
                    text-[10px]
                    font-bold
                    tracking-[0.25em]
                    text-blue-300
                    backdrop-blur-md
                  "
                  >
                    FEATURED
                  </div>

                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="
                    object-cover
                    transition-transform
                    duration-700
                    group-hover:scale-110
                  "
                  />

                  <div
                    className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black
                    via-black/10
                    to-transparent
                  "
                  />
                </div>

                {/* Content */}

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-bold text-white">
                    {service.title}
                  </h3>

                  <p
                    className="
                    mt-3
                    line-clamp-2
                    text-sm
                    leading-relaxed
                    text-zinc-400
                  "
                  >
                    {service.description}
                  </p>

                  <div
                    className="
                    mt-auto
                    flex
                    items-center
                    gap-2
                    pt-5
                    font-medium
                    text-blue-400
                  "
                  >
                    Learn More

                    <ArrowRight
                      size={18}
                      className="
                      transition-transform
                      duration-300
                      group-hover:translate-x-2
                    "
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* CTA */}

        <div className="mt-14 text-center">
          <Link
            href="/services"
            className="
            inline-flex
            items-center
            gap-2
            rounded-full
            bg-gradient-to-r
            from-blue-600
            to-blue-500
            px-8
            py-4
            font-semibold
            text-white
            transition-all
            duration-300
            hover:-translate-y-1
            hover:shadow-[0_0_40px_rgba(37,99,235,0.45)]
          "
          >
            View All Services
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}