import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/instrument-serif/400.css";
import "./globals.css";
import { siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  robots: process.env.DESIGN_REVIEW === "1" ? { index: false, follow: false } : undefined,
  title: { default: "Madeye.cloud | Websites for small businesses", template: "%s | Madeye.cloud" },
  description: "Madeye.cloud designs and builds professional websites for small businesses, including booking websites, portfolios, and landing pages.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a>{process.env.DESIGN_REVIEW === "1" && <div className="review-notice">Design preview for client approval</div>}{children}</body></html>;
}
