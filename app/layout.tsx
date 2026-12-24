import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: "Madeye.cloud | Websites for small businesses", template: "%s | Madeye.cloud" },
  description: "Madeye.cloud designs and builds professional websites for small businesses, including booking websites, portfolios, and landing pages.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a>{children}</body></html>;
}
