import { Intro, Site } from "@/components/site";
import { ContactForm } from "@/components/contact-form";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Contact", "Tell Madeye.cloud what kind of website you need and prepare your project enquiry.", "/contact");

export default function Contact() {
  const email = process.env.CONTACT_EMAIL;
  return <Site>
    <Intro label="Contact" title="Tell us about your project." description="Have a new business, a website that needs updating, or an idea for online booking? Start with a few details." />
    <section className="section contact-section"><div className="wrap contact-layout">
      <div className="section-heading"><span className="eyebrow">Project enquiry</span><h2>What are you working on?</h2>
        <p>{email ? "Prepare your enquiry, then open your email app to send it." : "Enquiry delivery is currently unavailable. Use the form to prepare and copy a draft."}</p>
      </div><ContactForm email={email} />
    </div></section>
  </Site>;
}
