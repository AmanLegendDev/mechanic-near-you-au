
/** @type {import('next').NextConfig} */

// Legacy service URLs -> New Melbourne service URLs
const serviceSlugs = [
  "engine-battery-replacement",
  "tyre-puncture-repair",
  "general-service",
  "mobile-logbook-service",
  "fuel-pump-replacement",
  "window-motor-replacement",
  "starter-motor-replacement",
  "alternator-replacement",
  "drive-belt-replacement",
  "brake-rotor-replacement",
  "body-trim-repair",
  "transmission-service",
  "o2-sensor-replacement",
  "catalytic-converter-replacement",
  "globe-bulb-replacement",
  "water-pump-replacement",
  "coolant-reservoir-replacement",
  "coolant-replacement",
  "bumper-repair",
  "wiper-blade-replacement",
  "mirror-replacement",
  "exhaust-repair",
  "air-cabin-filter-replacement",
  "oil-change-service",
  "brake-caliper-replacement",
  "jump-start-car-battery-service",
  "pre-purchase-car-inspection",
  "headlight-restoration",
];

const nextConfig = {
  images: {
    // Use Next.js' built-in optimizer for every image (Bunny CDN, Cloudinary
    // legacy uploads and /public). It resizes and serves WebP, so phones
    // no longer download multi-megabyte originals.
    formats: ["image/webp"],
    qualities: [70, 75, 85],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "mechanic-near-you-media-au.b-cdn.net",
      },
    ],
  },

  async redirects() {
    return [
      // Legacy service URLs -> New Melbourne service URLs
      ...serviceSlugs.map((slug) => ({
        source: `/services/${slug}`,
        destination: `/services/${slug}-melbourne`,
        permanent: true,
      })),

      // Old Logbook Service URL
      {
        source: "/services/logbook-service",
        destination: "/services/mobile-logbook-service-melbourne",
        permanent: true,
      },

      // Old Major Service URL
      {
        source: "/services/major-service",
        destination: "/services/mobile-logbook-service-melbourne",
        permanent: true,
      },

      // Old Oil Change URL
      {
        source: "/services/oil-change",
        destination: "/services/oil-change-service-melbourne",
        permanent: true,
      },

      // Merged duplicate blog posts (10 Dec 2026): each pair now points to the stronger post
      {
        source: "/blogs/how-much-does-a-full-car-service-cost-in-werribee-tarneit-point-cook",
        destination: "/blogs/full-car-service-cost-werribee-tarneit-point-cook",
        permanent: true,
      },
      {
        source: "/blogs/catalytic-converter-replacement-cost-australia",
        destination: "/blogs/catalytic-converter-replacement-cost-melbourne",
        permanent: true,
      },
      {
        source: "/blogs/fuel-pump-replacement-cost-melbourne",
        destination: "/blogs/fuel-pump-replacement-cost-six-warning-signs",
        permanent: true,
      },
      {
        source: "/blogs/can-a-mobile-mechanic-service-a-hybrid-toyota-hybrid-servicing",
        destination: "/blogs/hybrid-car-servicing-mobile-mechanic",
        permanent: true,
      },
      {
        source: "/blogs/toyota-hilux-service-cost-2027-395-capped-price-6-month-intervals-and-problems",
        destination: "/blogs/toyota-hilux-service-cost-schedule-common-problems",
        permanent: true,
      },

      // 26 Dec 2026: blog was competing with the service page for "pre purchase car inspection melbourne"; consolidate into the service page
      {
        source: "/blogs/pre-purchase-car-inspection-melbourne",
        destination: "/services/pre-purchase-car-inspection-melbourne",
        permanent: true,
      },

      // 27 Dec 2026: two CX-5 blogs competed for the same queries; keep the stronger one
      {
        source: "/blogs/mazda-cx-5-service-cost-schedule-common-problems",
        destination: "/blogs/mazda-cx5-common-problems-maintenance-costs-kilometres",
        permanent: true,
      },

      // Old Contact URL
      {
        source: "/contact",
        destination: "/book-service",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
