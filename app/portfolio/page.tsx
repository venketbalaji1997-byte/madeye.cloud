import { ContactCta, Intro, Site } from "@/components/site";
import { Work } from "@/components/work";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Our work", "See the Kaarigai Designs client website and try Madeye.cloud’s interactive salon booking demo.", "/portfolio");

export default function Portfolio() {
  return <Site>
    <Intro label="Our work" title="See what we build." description="Visit the Kaarigai Designs client website, then try booking an appointment in our interactive salon demo." />
    <Work full /><ContactCta />
  </Site>;
}
