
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
    // Cloudinary resizes and compresses images (see app/lib/cloudinaryLoader.js)
    loader: "custom",
    loaderFile: "./app/lib/cloudinaryLoader.js",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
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
