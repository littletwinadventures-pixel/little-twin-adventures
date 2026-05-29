import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/about",
    "/watch",
    "/books",
    "/recipes",
    "/blog",
    "/gear",
    "/shop",
    "/work-with-us",
    "/contact",
    "/affiliate-disclosure",
    "/privacy",
    "/terms"
  ];

  return routes.map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
    lastModified: new Date()
  }));
}

