// app/sitemap.ts
import type { MetadataRoute } from "next";

const BASE_URL = "https://nexmyr.com";

const STATIC_PATHS = [
  "/",
  "/projects",
  "/pricings",
  "/pricings/sites-web",
  "/pricings/applications",
  "/pricings/maintenance",
  "/audit-sites-web",
  "/kap-numerik",
  "/journey",
  "/contact",
  // "/blog",   // à activer quand le blog existera
];

export default function sitemap(): MetadataRoute.Sitemap {
  return STATIC_PATHS.map((path) => ({
    url: `${BASE_URL}${path}`,
  }));
}
