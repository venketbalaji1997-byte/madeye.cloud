import { Intro, Site } from "@/components/site";
import { ContactForm } from "@/components/contact-form";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Contact", "Tell Madeye.cloud what kind of website you need and send your project enquiry.", "/contact");

export default function Contact() {
  return <Site>
    <Intro label="Contact" title="Tell us about your project." description="Have a new business, a website that needs updating, or an idea for online booking? Start with a few details." />
    <section className="section contact-section"><div className="wrap contact-layout">
      <div className="section-heading"><span className="eyebrow">Project enquiry</span><h2>What are you working on?</h2>
        <p>Share a few details about your business and what you’d like the website to do.</p>
      </div><ContactForm />
    </div></section>
  </Site>;
}
