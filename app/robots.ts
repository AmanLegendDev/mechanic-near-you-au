import type { MetadataRoute } from "next";

const siteUrl = "https://www.mechanicnearyou.com.au";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/admin/",
          "/login",
          "/review-booking",
          "/booking-success",
        ],
      },

      {
        userAgent: "GPTBot",
        allow: "/",
      },
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
      },
      {
        userAgent: "ChatGPT-User",
        allow: "/",
      },

      {
        userAgent: "ClaudeBot",
        allow: "/",
      },
      {
        userAgent: "Claude-SearchBot",
        allow: "/",
      },

      {
        userAgent: "Google-Extended",
        allow: "/",
      },

      {
        userAgent: "PerplexityBot",
        allow: "/",
      },

      {
        userAgent: "Applebot",
        allow: "/",
      },

      {
        userAgent: "Googlebot",
        allow: "/",
      },

      {
        userAgent: "Googlebot-Image",
        allow: "/",
      },

      {
        userAgent: "Googlebot-News",
        allow: "/",
      },

      {
        userAgent: "Googlebot-Video",
        allow: "/",
      },

      {
        userAgent: "Bingbot",
        allow: "/",
      },

      {
        userAgent: "DuckDuckBot",
        allow: "/",
      },

      {
        userAgent: "Bravebot",
        allow: "/",
      },

      {
        userAgent: "CCBot",
        allow: "/",
      },

      {
        userAgent: "Amazonbot",
        allow: "/",
      },

      {
        userAgent: "Meta-ExternalAgent",
        allow: "/",
      },

      {
        userAgent: "FacebookBot",
        allow: "/",
      },

      {
        userAgent: "Bytespider",
        allow: "/",
      },

      {
        userAgent: "Yandex",
        allow: "/",
      },

      {
        userAgent: "Baiduspider",
        allow: "/",
      },
    ],

    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}