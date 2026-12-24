import { Benefits, ContactCta, Intro, Process, Site } from "@/components/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("About", "Learn how Madeye.cloud helps small businesses get online with professional, practical websites.", "/about");

export default function About() {
  return <Site>
    <Intro label="About Madeye.cloud" title="Good websites should be within reach." description="We help small businesses establish a professional online presence with websites shaped around how they work and what their customers need." />
    <section className="section about-story"><div className="wrap benefits-inner">
      <div className="section-heading"><span className="eyebrow">Our mission</span><h2>Make it easier to do business online.</h2></div>
      <div><p>People often look up a business before they visit, call, or make a booking. We want the website they find to make that next step easy.</p>
        <p>We work with independent businesses that need a focused website at a scope they can afford. We start by asking what customers need to know, then design and build around those answers.</p></div>
    </div></section>
    <Benefits /><Process /><ContactCta />
  </Site>;
}
