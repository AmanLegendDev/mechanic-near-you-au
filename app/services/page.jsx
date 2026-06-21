"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import { useEffect, useState } from "react";
import Nav from "@/components/Nav";

export default function ServicesPage() {
    const [services, setServices] =
  useState([]);

const [loading, setLoading] =
  useState(true);

useEffect(() => {

  const fetchServices =
    async () => {

      try {

        const res =
          await fetch("/api/services");

        const data =
          await res.json();

        setServices(
          data.filter(
            (service) =>
              service.status === "active"
          )
        );

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    };

  fetchServices();

}, []);console.log(services);
  return (
    <>
    <Nav></Nav>
    <main className="bg-black text-white">

      {/* Hero */}

      <section
        className="
          relative
          overflow-hidden
          min-h-[85vh]
          flex
          items-center
           pt-32  
           
           p-6
        "
      >

        {/* Background Image */}

        <Image
          src="/hero.png"
          alt="Professional Mechanic"
          fill
          priority
          className="
            object-cover
          "
        />

        {/* Overlay */}

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-r
            from-black
            via-black/80
            to-black/40
          "
        />

        <div
          className="
            absolute
            inset-0
            bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.15),transparent_70%)]
          "
        />

        {/* Content */}

        <div
          className="
            relative
            z-10
            mx-auto
            w-full
            max-w-7xl
            px-6
            lg:px-8
          "
        >

          <div className="max-w-3xl">

            <div
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-blue-500/30
                bg-blue-500/10
                px-5
                py-2
                text-sm
                font-medium
                text-blue-300
                backdrop-blur-md
              "
            >
              <Wrench size={16} />
              Professional Mobile Mechanic
            </div>

            <h1
              className="
                mt-6
                text-5xl
                font-bold
                leading-tight
                md:text-7xl
              "
            >
              Professional
              <span className="text-blue-500">
                {" "}Automotive
              </span>
              <br />
              Services
            </h1>

            <p
              className="
                mt-6
                max-w-2xl
                text-lg
                leading-relaxed
                text-zinc-300
                md:text-xl
              "
            >
              Expert mobile mechanic services
              delivered directly to your location.
              Fast diagnostics, repairs, maintenance
              and vehicle inspections with
              professional workmanship.
            </p>

            <div
              className="
                mt-10
                flex
                flex-col
                gap-4
                pb-32
                sm:flex-row
              "
            >

              <Link
                href="/booking"
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                  rounded-2xl
                  bg-blue-600
                  px-8
                  py-4
                  font-semibold
                  transition-all
                  hover:bg-blue-500
                  hover:shadow-[0_0_35px_rgba(37,99,235,0.4)]
                "
              >
                Book A Service

                <ArrowRight size={18} />
              </Link>

              <a
                href="tel:+61000000000"
                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  px-8
                  py-4
                  font-semibold
                  backdrop-blur-md
                  transition-all
                  hover:bg-white/10
                "
              >
                Call Now
              </a>

            </div>

          </div>

        </div>

      </section>

      {/* Part 2 Here */}
      {/* Stats Section */}

      <section
        className="
          relative
          border-y
          border-white/10
          bg-[#050505]
          py-20
          p-4
        "
      >

        <div
          className="
            absolute
            left-0
            top-0
            h-72
            w-72
            rounded-full
            bg-blue-600/10
            blur-[120px]
          "
        />

        <div
          className="
            mx-auto
            max-w-7xl
            px-6
            lg:px-8
          "
        >

          <div
            className="
              grid
              gap-6
              md:grid-cols-2
              xl:grid-cols-4
            "
          >

            

          

          </div>

          {/* Intro */}

          <div
            className="
              mt-2
              text-center
            "
          >

            <span
              className="
                rounded-full
                border
                border-blue-500/30
                bg-blue-500/10
                px-5
                py-2
                text-sm
                font-medium
                text-blue-300
              "
            >
              OUR SERVICES
            </span>

            <h2
              className="
                mt-6
                text-4xl
                font-bold
                md:text-6xl
              "
            >
              Automotive Solutions
              <br />
              Built Around You
            </h2>

            <p
              className="
                mx-auto
                mt-6
                max-w-3xl
                text-lg
                leading-relaxed
                text-zinc-400
              "
            >
              Whether you need emergency repairs,
              diagnostics, brake services, battery
              replacement or scheduled maintenance,
              our mobile mechanics bring professional
              expertise directly to your location.
            </p>

          </div>

        </div>

      </section>

      {/* Part 3 Here */}
            {/* Services Grid */}

      <section
        className="
          relative
          overflow-hidden
          bg-[#050505]
          py-24
        "
      >

        <div
          className="
            absolute
            right-0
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
            max-w-7xl
            px-6
            lg:px-8
          "
        >

          <div
            className="
              grid
              gap-8
              md:grid-cols-2
              xl:grid-cols-3
            "
          >

            {services.map((service) => (

              <div
                key={service._id}
                className="
                  group
                  overflow-hidden
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/[0.03]
                  backdrop-blur-xl
                  transition-all
                  duration-500
                  hover:-translate-y-2
                  hover:border-blue-500/30
                  hover:shadow-[0_20px_60px_rgba(37,99,235,0.2)]
                "
              >

                {/* Image */}

               <div
  className="
    relative
    h-[250px]
    overflow-hidden
    
  "
>
  <img
    src={service.featuredImage}
    alt={service.title}
    className="
      h-full
      w-full
      object-cover
    "
  />

                  <div
                    className="
                      absolute
                      inset-0
                      bg-gradient-to-t
                      from-black
                      via-black/20
                      to-transparent
                    "
                  />

                  {service.featured && (

                    <div
                      className="
                        absolute
                        left-4
                        top-4
                        rounded-full
                        border
                        border-blue-500/20
                        bg-blue-500/10
                        px-4
                        py-2
                        text-xs
                        font-semibold
                        text-blue-300
                        backdrop-blur-xl
                      "
                    >
                      FEATURED
                    </div>

                  )}

                </div>

                {/* Content */}

                <div className="p-6">

                  <h3
                    className="
                      text-2xl
                      font-bold
                      text-white
                    "
                  >
                    {service.title}
                  </h3>

                  <p
                    className="
                      mt-3
                      line-clamp-3
                      text-zinc-400
                    "
                  >
                    {service.shortDescription}
                  </p>

                  {/* Meta */}

                  <div
                    className="
                      mt-6
                      flex
                      items-center
                      justify-between
                    "
                  >

                    <div>

                      <p
                        className="
                          text-xs
                          uppercase
                          tracking-wider
                          text-zinc-500
                        "
                      >
                        Starting From
                      </p>

                      <h4
                        className="
                          mt-1
                          text-2xl
                          font-bold
                          text-blue-400
                        "
                      >
                        $
                        {service.startingPrice}
                      </h4>

                    </div>

                    <div className="text-right">

                      <p
                        className="
                          text-xs
                          uppercase
                          tracking-wider
                          text-zinc-500
                        "
                      >
                        Duration
                      </p>

                      <h4
                        className="
                          mt-1
                          font-semibold
                          text-white
                        "
                      >
                        {service.estimatedTime}
                      </h4>

                    </div>

                  </div>

                  {/* Buttons */}

                  <div
                    className="
                      mt-8
                      grid
                      gap-3
                    "
                  >

                    <Link
                      href={`/services/${service.slug}`}
                      className="
                        rounded-2xl
                        border
                        border-white/10
                        bg-white/5
                        py-3
                        text-center
                        font-medium
                        text-white
                        transition-all
                        hover:bg-white/10
                      "
                    >
                      View Details
                    </Link>
<Link
  href={`/book-service?service=${service._id}`}
  className="
    rounded-2xl
    bg-blue-600
    py-3
    text-center
    font-semibold
    text-white
  "
>
  Book Service
</Link>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Part 4 Here */}      {/* Why Choose Us */}

      <section
        className="
          border-t
          border-white/10
          bg-[#050505]
          py-24
        "
      >

        <div
          className="
            mx-auto
            max-w-7xl
            px-6
            lg:px-8
          "
        >

          <div className="text-center">

            <span
              className="
                rounded-full
                border
                border-blue-500/30
                bg-blue-500/10
                px-5
                py-2
                text-sm
                font-medium
                text-blue-300
              "
            >
              WHY CHOOSE US
            </span>

            <h2
              className="
                mt-6
                text-4xl
                font-bold
                md:text-6xl
              "
            >
              Trusted Automotive
              Experts
            </h2>

          </div>

          <div
            className="
              mt-16
              grid
              gap-6
              md:grid-cols-2
              xl:grid-cols-4
            "
          >

            <div
              className="
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                p-8
              "
            >
              <h3 className="text-xl font-bold">
                Mobile Service
              </h3>

              <p className="mt-4 text-zinc-400">
                We come directly to
                your home, workplace
                or roadside location.
              </p>
            </div>

            <div
              className="
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                p-8
              "
            >
              <h3 className="text-xl font-bold">
                Fast Response
              </h3>

              <p className="mt-4 text-zinc-400">
                Same-day appointments
                available for most
                automotive services.
              </p>
            </div>

            <div
              className="
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                p-8
              "
            >
              <h3 className="text-xl font-bold">
                Fair Pricing
              </h3>

              <p className="mt-4 text-zinc-400">
                Transparent quotes
                with no hidden fees
                or unexpected charges.
              </p>
            </div>

            <div
              className="
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                p-8
              "
            >
              <h3 className="text-xl font-bold">
                Quality Work
              </h3>

              <p className="mt-4 text-zinc-400">
                Professional repairs
                backed by experience
                and attention to detail.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* CTA Section */}

      <section
        className="
          relative
          overflow-hidden
          py-24
        "
      >

        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-[500px]
            w-[500px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-blue-600/10
            blur-[150px]
          "
        />

        <div
          className="
            relative
            z-10
            mx-auto
            max-w-5xl
            px-6
            text-center
          "
        >

            <h2
              className="
                text-4xl
                font-bold
                md:text-6xl
              "
            >
              Need A Mechanic
              Today?
            </h2>

            <p
              className="
                mx-auto
                mt-6
                max-w-2xl
                text-lg
                text-zinc-400
              "
            >
              Book your service in
              minutes and let our
              professional mechanic
              come directly to you.
            </p>

            <div
              className="
                mt-10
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
                p-4
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  px-10
                  py-4
                  font-semibold
                  text-white
                  transition-all
                  hover:bg-white/10
                "
              >
                Call Now
              </a>

            </div>

        </div>

      </section>
    </main>
    </>
    
  );
  
}
