import type { Metadata } from "next";

export const siteUrl = new URL(process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://madeye.cloud"));

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "Madeye.cloud", type: "website", images: ["/opengraph-image"] },
  };
}
