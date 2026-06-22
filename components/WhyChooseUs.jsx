"use client";

import {
MapPin,
Clock3,
Wrench,
BadgeDollarSign,
ShieldCheck,
Siren,
} from "lucide-react";

export default function WhyChooseUs() {
const features = [
{
icon: MapPin,
title: "Mobile Service At Your Location",
desc: "Our mechanics travel directly to your location, saving you time and hassle.",
},
{
icon: Clock3,
title: "Fast Response Time",
desc: "Quick scheduling and rapid assistance when you need help most.",
},
{
icon: Wrench,
title: "Experienced Mechanics",
desc: "Qualified professionals with extensive automotive repair experience.",
},
{
icon: BadgeDollarSign,
title: "Transparent Pricing",
desc: "Clear upfront pricing with no hidden surprises.",
},
{
icon: ShieldCheck,
title: "Quality Workmanship",
desc: "Reliable repairs performed with attention to detail.",
},
{
icon: Siren,
title: "Emergency Assistance",
desc: "Emergency support available when unexpected issues arise.",
},
];

return ( <section id="why-us" className="relative py-10 overflow-hidden"> <div className="absolute left-0 top-0 h-96 w-96 bg-blue-600/10 blur-[120px]" />


  <div className="container mx-auto px-6">

    <div className="mx-auto max-w-3xl text-center">
      <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
        Why Choose Us
      </span>

      <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
        Why Choose Mechanic Near You?
      </h2>

      <p className="mt-5 text-zinc-400">
        Fast, reliable and professional mobile mechanic services delivered directly to your location.
      </p>
    </div>

    <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {features.map((item, index) => {
        const Icon = item.icon;

        return (
          <div
            key={index}
            className="
              group
              relative
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              bg-white/5
              p-7
              backdrop-blur-xl
              transition-all
              duration-300
              hover:-translate-y-2
              hover:border-blue-500/30
            "
          >
            <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-blue-600/10 blur-3xl opacity-0 transition duration-300 group-hover:opacity-100" />

            <div className="relative">
              <div className="inline-flex rounded-2xl bg-blue-500/10 p-4">
                <Icon
                  size={28}
                  className="text-blue-400"
                />
              </div>

              <h3 className="mt-5 text-xl font-semibold text-white">
                {item.title}
              </h3>

              <p className="mt-3 text-zinc-400 leading-relaxed">
                {item.desc}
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
