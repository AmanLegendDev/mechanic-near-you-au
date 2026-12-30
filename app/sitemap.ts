
import type { MetadataRoute } from "next";
import { serviceAreas } from "@/data/serviceAreas";
import { carMakes } from "@/data/carMakes";
import { connectDB } from "@/app/lib/db";
import Service from "@/models/Service";
import Blog from "@/models/Blog";


export const dynamic = "force-dynamic";
export const revalidate = 0;


const siteUrl = "https://www.mechanicnearyou.com.au";



// Old service slugs that now redirect to the new Melbourne URLs.
// Do not include redirecting URLs in the sitemap.
const legacyServiceSlugs = [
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
  "oil-change",
  "oil-change-service",
  "brake-caliper-replacement",
  "jump-start-car-battery-service",
  "pre-purchase-car-inspection",
  "headlight-restoration",
  "wrong-fuel-rescue",
];

// Wrong Fuel Rescue page does not exist yet.
// Exclude it until the actual page is rebuilt.
const unavailableServiceSlugs = [
  "wrong-fuel-rescue-melbourne",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connectDB();

  const excludedSlugs = [
    ...legacyServiceSlugs,
    ...unavailableServiceSlugs,
  ];

  const [services, blogs] = await Promise.all([
    Service.find(
      {
        status: "active",
        slug: { $nin: excludedSlugs },
      },
      {
        slug: 1,
        updatedAt: 1,
      }
    ).lean(),



    Blog.find(
      { status: "published"},
      {
        slug: 1,
        updatedAt: 1,
      }
    ).lean(),
  ]);

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/services`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/locations`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/price-checker`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/book-service`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/blogs`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
  ];

  const servicePages: MetadataRoute.Sitemap = services.map(
    (service) => ({
      url: `${siteUrl}/services/${service.slug}`,
      lastModified: service.updatedAt
        ? new Date(service.updatedAt)
        : new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  const blogPages: MetadataRoute.Sitemap = blogs.map((blog) => ({
    url: `${siteUrl}/blogs/${blog.slug}`,
    lastModified: blog.updatedAt
      ? new Date(blog.updatedAt)
      : new Date(),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const locationPages: MetadataRoute.Sitemap = serviceAreas.map(
    (area) => ({
      url: `${siteUrl}/locations/${area.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  return [
    ...staticPages,
    ...servicePages,
    ...blogPages,
    ...locationPages,
    {
      url: `${siteUrl}/cars`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    ...carMakes.map((m) => ({
      url: `${siteUrl}/cars/${m.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
