export const dynamic = "force-dynamic";
import FAQSchema from "@/components/seo/FAQSchema";

export const metadata = {
  title: "Mobile Car Repairs & Servicing Melbourne | Full Price List",

  description:
    " Browse mobile car repairs Melbourne wide — logbook service, brake repairs, battery replacement, diagnostics & more. Upfront pricing, mechanic comes to you.",

  alternates: {
    canonical: "https://mechanicnearyou.com.au/services",
  },

  openGraph: {
    title: "Mobile Mechanic Services Melbourne | Mechanic Near You",

    description:
      "Professional mobile mechanic services across Melbourne and surrounding suburbs.",

    url: "https://mechanicnearyou.com.au/services",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mechanic Near You",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Mobile Mechanic Services Melbourne",

    description:
      "Professional mobile mechanic services across Melbourne.",

    images: ["/og-image.jpg"],
  },
};


import WebPageSchema from "@/components/seo/WebPageSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

import { connectDB } from "@/app/lib/db";
import Service from "@/models/Service";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const serviceFaqs = [
  {
    question: "What mobile mechanic services do you provide in Melbourne?",
    answer:
      "Mechanic Near You provides mobile car servicing, logbook servicing, brake repairs, battery replacement, vehicle diagnostics, roadside assistance and other automotive repair services across Melbourne and surrounding suburbs.",
  },
  {
    question: "Can a mobile mechanic come to my home or workplace?",
    answer:
      "Yes. Our mobile mechanics can come to your home, workplace or a suitable roadside location, depending on the service required and your location.",
  },
  {
    question: "How much does a mobile mechanic service cost?",
    answer:
      "Service pricing varies depending on the vehicle, service required and repair work involved. Individual service pages provide starting prices where available, with pricing confirmed based on the work required.",
  },
  {
    question: "Do you provide same-day mobile mechanic services?",
    answer:
      "Same-day appointments are available for many automotive services depending on mechanic availability, location and the type of repair or service required.",
  },
  {
    question: "Which areas do your mobile mechanics cover?",
    answer:
      "Mechanic Near You provides mobile mechanic services across Melbourne and surrounding areas, including suburbs in the Wyndham region.",
  },
  {
    question: "How can I book a mobile mechanic?",
    answer:
      "You can book a mobile mechanic by selecting the service you need and completing the online booking form. You can also contact our team directly if you need assistance choosing a service.",
  },
];
export default async function ServicesPage() {
   await connectDB();

const services = await Service.find({
  status: "active",
})
.sort({ displayOrder: 1 })
.lean();
  return (
    <>

    <WebPageSchema
  title="Mobile Mechanic Services Melbourne"
  description="Professional mobile mechanic services across Melbourne."
  url="https://mechanicnearyou.com.au/services"
/>

<BreadcrumbSchema
  items={[
    {
      name: "Home",
      url: "https://mechanicnearyou.com.au",
    },
    {
      name: "Services",
      url: "https://mechanicnearyou.com.au/services",
    },
  ]}
/>
<FAQSchema faqs={serviceFaqs} />
    <Nav></Nav>
    <main className="bg-black text-white">

      {/* Hero */}


      {/* Part 2 Here */}
    

<section
  className="
    mt-4
    relative
    bg-[#050505]
    pt-20
    pb-10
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

         <h1
 className="
 mt-6
 mx-auto
 max-w-4xl
 text-4xl
 font-bold
 leading-tight
 md:text-6xl
 "
>
              Automotive Solutions
              <br />
              Built Around You
            </h1>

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
    pt-8
    pb-20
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
            blur-[40px]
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
          <div className="mb-12 max-w-3xl">
  <h2 className="text-3xl font-bold md:text-4xl">
    Our Mobile Mechanic Services
  </h2>

  <p className="mt-4 text-lg leading-relaxed text-zinc-400">
    Explore our mobile mechanic services across Melbourne, including car
    servicing, diagnostics, brake repairs, battery replacement and other
    automotive repairs. Choose a service to view detailed information,
    pricing and booking options.
  </p>
</div>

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
  <Image
  src={service.featuredImage}
  alt={service.title}
  fill
  className="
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
            blur-[50px]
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
      
      
      <div className="p-4"><Footer/></div>
    </main>
    </>
    
  );
  
}
