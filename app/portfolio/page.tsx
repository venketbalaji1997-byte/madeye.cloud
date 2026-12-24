import { ContactCta, Intro, Site } from "@/components/site";
import { Work } from "@/components/work";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Our work", "Explore Madeye.cloud’s sample websites, including an interactive salon booking demo and a café website.", "/portfolio");

export default function Portfolio() {
  return <Site>
    <Intro label="Our work" title="See what we can build." description="Explore sample websites made for the kinds of businesses we work with. Try the salon booking demo or see how a café could present its menu and hours." />
    <Work full /><ContactCta />
  </Site>;
}
