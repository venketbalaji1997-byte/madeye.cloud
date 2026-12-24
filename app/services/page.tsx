import { ContactCta, Intro, Process, Services, Site } from "@/components/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Website services", "Explore business websites, online booking, portfolios, landing pages, custom features, and website support.", "/services");

export default function ServicesPage() {
  return <Site>
    <Intro label="Services" title="Find the right website for your business." description="We’ll help you choose the pages and features that make sense for your customers, then handle the design and build." />
    <Services detailed /><Process /><ContactCta />
  </Site>;
}
