import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/about", "/services", "/portfolio", "/contact", "/demos/booking"]
    .map((route) => ({ url: new URL(route, siteUrl).href }));
}
