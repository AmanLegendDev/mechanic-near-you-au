import type { MetadataRoute } from "next";
import { serviceAreas } from "@/data/serviceAreas";
import { connectDB } from "@/app/lib/db";
import Service from "@/models/Service";
import Blog from "@/models/Blog";

const siteUrl = "https://mechanicnearyou.com.au";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connectDB();

  const [services, blogs] = await Promise.all([
    Service.find(
      { status: "active" },
      {
        slug: 1,
        updatedAt: 1,
      }
    ).lean(),

    Blog.find(
      { status: "published" },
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
      url: `${siteUrl}/blogs`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/book-service`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteUrl}/terms-and-conditions`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },

        {
  url: `${siteUrl}/locations`,
  lastModified: new Date(),
  changeFrequency: "weekly",
  priority: 0.9,
},
  ];

  const servicePages: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${siteUrl}/services/${service.slug}`,
    lastModified: service.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogPages: MetadataRoute.Sitemap = blogs.map((blog) => ({
    url: `${siteUrl}/blogs/${blog.slug}`,
    lastModified: blog.updatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

        const locationPages: MetadataRoute.Sitemap =
  serviceAreas.map((area) => ({
    url: `${siteUrl}/locations/${area.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));
return [
  ...staticPages,
  ...servicePages,
  ...blogPages,
  ...locationPages,
];
}
