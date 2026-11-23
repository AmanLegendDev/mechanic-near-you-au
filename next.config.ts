
/** @type {import('next').NextConfig} */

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
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },

  async redirects() {
    return [
      // Old service URLs -> New Melbourne service URLs
      ...serviceSlugs.map((slug) => ({
        source: `/services/${slug}`,
        destination: `/services/${slug}-melbourne`,
        permanent: true,
      })),

      // Old oil change URL
      {
        source: "/services/oil-change",
        destination: "/services/oil-change-service-melbourne",
        permanent: true,
      },

      // Wrong Fuel Rescue page is currently missing.
      // Temporary redirects until the actual page is restored.
      {
        source: "/services/wrong-fuel-rescue",
        destination: "/services",
        permanent: false,
      },
      {
        source: "/services/wrong-fuel-rescue-melbourne",
        destination: "/services",
        permanent: false,
      },

      // Old contact URL
      {
        source: "/contact",
        destination: "/book-service",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
