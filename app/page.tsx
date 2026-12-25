import Image from "next/image";
import Link from "next/link";
import { Benefits, ContactCta, Faq, Process, Services, Site } from "@/components/site";
import { Enter } from "@/components/motion";
import { pageMetadata } from "@/lib/seo";

export const metadata = { ...pageMetadata("Websites for small businesses", "Mobile-friendly business websites, online booking, portfolios, and landing pages built for small businesses.", "/"), title: { absolute: "Madeye.cloud | Websites for small businesses" } };

export default function Home() {
  return <Site>
    <section className="hero"><div className="wrap hero-inner">
      <Enter className="hero-content">
        <p className="eyebrow">Web design for your businesses</p>
        <h1>Your business<br className="hero-break" /> deserves a<br className="hero-break" /> <span className="hero-accent">better website.</span></h1>
        <p className="hero-description">We make websites for independent businesses. Give people a place to see your work, get in touch, or book a time.</p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/contact">Get your website</Link>
          <a className="text-link" href="#services">Explore services</a>
        </div>
      </Enter>
      <Enter className="hero-visual" delay={0.08} fade>
        <Image src="/images/studio-worktable.jpg" alt="Cutting shears, paper patterns, and cobalt fabric laid out on a maker’s worktable" fill sizes="(max-width: 760px) 92vw, (max-width: 1300px) 48vw, 570px" preload />
      </Enter>
    </div></section>
    <Services />
    <Process /><Benefits /><Faq /><ContactCta />
  </Site>;
}
