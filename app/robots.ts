import type { MetadataRoute } from "next";

const siteUrl = "https://www.mechanicnearyou.com.au";

// A bot that has its own group ignores the "*" group, so every group
// repeats these paths.
const privatePaths = [
  "/api/",
  "/admin/",
  "/login",
  "/review-booking",
  "/booking-success",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: privatePaths,
      },

      {
        userAgent: "GPTBot",
        allow: "/",
        disallow: privatePaths,
      },
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
        disallow: privatePaths,
      },
      {
        userAgent: "ChatGPT-User",
        allow: "/",
        disallow: privatePaths,
      },

      {
        userAgent: "ClaudeBot",
        allow: "/",
        disallow: privatePaths,
      },
      {
        userAgent: "Claude-SearchBot",
        allow: "/",
        disallow: privatePaths,
      },

      {
        userAgent: "Google-Extended",
        allow: "/",
        disallow: privatePaths,
      },

      {
        userAgent: "PerplexityBot",
        allow: "/",
        disallow: privatePaths,
      },

      {
        userAgent: "Applebot",
        allow: "/",
        disallow: privatePaths,
      },

      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: privatePaths,
      },

      {
        userAgent: "Googlebot-Image",
        allow: "/",
        disallow: privatePaths,
      },

      {
        userAgent: "Googlebot-News",
        allow: "/",
        disallow: privatePaths,
      },

      {
        userAgent: "Googlebot-Video",
        allow: "/",
        disallow: privatePaths,
      },

      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: privatePaths,
      },

      {
        userAgent: "DuckDuckBot",
        allow: "/",
        disallow: privatePaths,
      },

      {
        userAgent: "Bravebot",
        allow: "/",
        disallow: privatePaths,
      },

      {
        userAgent: "CCBot",
        allow: "/",
        disallow: privatePaths,
      },

      {
        userAgent: "Amazonbot",
        allow: "/",
        disallow: privatePaths,
      },

      {
        userAgent: "Meta-ExternalAgent",
        allow: "/",
        disallow: privatePaths,
      },

      {
        userAgent: "FacebookBot",
        allow: "/",
        disallow: privatePaths,
      },

      {
        userAgent: "Bytespider",
        allow: "/",
        disallow: privatePaths,
      },

      {
        userAgent: "Yandex",
        allow: "/",
        disallow: privatePaths,
      },

      {
        userAgent: "Baiduspider",
        allow: "/",
        disallow: privatePaths,
      },
    ],

    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}