import Link from "next/link";
import { ArrowUpRight, ArrowRight, Check, Plus } from "lucide-react";
import { Brand } from "./brand";
import { Header } from "./header";
import { Enter, Reveal } from "./motion";
import { faq, nav, services, steps } from "@/lib/content";

export function Site({ children }: { children: React.ReactNode }) {
  return <><Header /><main id="main">{children}</main><Footer /></>;
}

function Footer() {
  return <footer className="footer"><div className="wrap">
    <div className="footer-top"><div><Brand /><p>Websites for small businesses.</p></div>
    <nav aria-label="Footer navigation">{nav.slice(1).map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Madeye.cloud</span><Link href="/demos/booking">Explore the booking demo <ArrowUpRight size={14} /></Link></div>
  </div></footer>;
}

export function Intro({ label, title, description }: { label: string; title: string; description: string }) {
  return <section className="page-intro"><Enter className="wrap">
    <span className="eyebrow">{label}</span><h1>{title}</h1><p>{description}</p>
  </Enter></section>;
}

export function Services({ detailed = false }: { detailed?: boolean }) {
  return <section className="section services-section" id="services"><div className="wrap">
    {!detailed && <Reveal className="section-heading centered"><span className="eyebrow">What we do</span>
      <h2>Built around your business.</h2><p>From your first website to online booking, we build what your customers need to take the next step.</p>
    </Reveal>}
    <div className="service-grid">{services.map(({ title, icon: Icon, description, detail }) =>
      <article key={title} className="service-card">
        <span className="service-icon"><Icon size={22} strokeWidth={1.8} /></span>
        <h3>{title}</h3><p>{detailed ? detail : description}</p>
        {!detailed && <Link href={`/services#${title.toLowerCase().replaceAll(/[^a-z]+/g, "-")}`} aria-label={`Learn about ${title.toLowerCase()}`} className="card-link"><ArrowUpRight size={19} /></Link>}
        {detailed && <span id={title.toLowerCase().replaceAll(/[^a-z]+/g, "-")} className="card-anchor" />}
      </article>)}</div>
  </div></section>;
}

export function Process() {
  return <section className="section process"><div className="wrap">
    <Reveal className="section-heading"><span className="eyebrow">How it works</span><h2>From first chat to launch.</h2></Reveal>
    <ol>{steps.map((step, index) => <li key={step.title}><span className="step-number">0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
  </div></section>;
}

export function Benefits() {
  return <section className="section benefits"><div className="wrap benefits-inner">
    <Reveal className="section-heading"><span className="eyebrow">Why Madeye.cloud</span><h2>A website you can put to work.</h2>
      <p>We design around what your customers come to do, from finding your opening hours to booking an appointment.</p></Reveal>
    <ul>{[["Designed for phones", "Make the important things easy to find on a small screen."], ["Clear scope up front", "Know what’s included, what it costs, and what we need from you."], ["Support after launch", "Get help when your business grows or your site needs an update."]].map(([title, description]) =>
      <li key={title}><span className="service-icon"><Check size={19} /></span><div><h3>{title}</h3><p>{description}</p></div></li>)}</ul>
  </div></section>;
}

export function Faq() {
  return <section className="section faq"><div className="wrap faq-inner">
    <Reveal className="section-heading"><span className="eyebrow">FAQ</span><h2>A few things you might be wondering.</h2></Reveal>
    <div>{faq.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={18} /></summary><p>{answer}</p></details>)}</div>
  </div></section>;
}

export function ContactCta() {
  return <section className="cta-section"><div className="wrap cta-inner">
    <div><h2>Let’s build your website.</h2><p>Tell us what you have in mind, even if it’s still taking shape.</p></div>
    <Link href="/contact" className="button button-mint">Get your website <ArrowRight size={18} /></Link>
  </div></section>;
}
