import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { Booking } from "@/components/booking";
import { pageMetadata } from "@/lib/seo";
import { studioServices, studioTeam } from "@/lib/studio";
import "../demo.css";

export const metadata = pageMetadata("Modern Beauty Studio booking demo", "Try a sample salon booking flow by choosing a treatment, selecting a time, and confirming a demo appointment.", "/demos/booking");

export default function Studio() {
  return <div className="demo-site">
    <div className="demo-banner"><Link href="/portfolio"><ArrowLeft size={14} /> Madeye.cloud portfolio</Link><span>Interactive website demo</span></div>
    <header className="demo-wrap demo-header">
      <a href="#main" className="studio-brand">modern<span>.</span><small>BEAUTY STUDIO</small></a>
      <nav aria-label="Studio navigation"><a href="#treatments">Services</a><a href="#team">Our team</a><a href="#visit">Visit</a></nav>
      <a href="#book" className="demo-button">Book a visit <ArrowUpRight size={16} /></a>
    </header>
    <main id="main">
      <section className="demo-hero demo-wrap">
        <div><span className="demo-kicker">Modern Beauty Studio</span><h1>Good hair.<br />Better days.</h1>
          <p>A neighbourhood studio for thoughtful hair, skin, and brow treatments.</p>
          <a className="demo-button" href="#book">Book an appointment <ArrowUpRight size={17} /></a></div>
        <div className="demo-hero-photo"><Image src="/images/studio.jpg" alt="Modern Beauty Studio with arched mirrors and warm leather styling chairs" fill sizes="(max-width: 700px) 95vw, 650px" preload /></div>
      </section>
      <section className="demo-section demo-wrap" id="treatments"><span className="demo-kicker">Treatment menu</span><h2>Find your next treatment.</h2>
        <div className="treatment-grid">{studioServices.map((item) => <article key={item.id}><div><h3>{item.name}</h3><b>${item.price}</b></div>
          <p>{item.description}</p><small><CalendarDays size={15} /> {item.duration} minutes</small></article>)}</div>
      </section>
      <Booking />
      <section className="demo-section demo-wrap" id="team"><span className="demo-kicker">Our team</span><h2>Meet your specialists.</h2>
        <div className="treatment-grid">{studioTeam.map((person) => <article key={person.name}><small>{person.role}</small><h3>{person.name}</h3><p>{person.bio}</p></article>)}</div>
      </section>
      <section className="demo-section visit-section" id="visit"><div className="demo-wrap"><span className="demo-kicker">Studio information · demo</span><h2>Plan a visit.</h2>
        <p><MapPin size={17} /> 18 Juniper Lane, Portland, OR (fictional)</p><p>Tuesday–Saturday, 10 AM–6 PM</p><p>studio@example.com · +1 (503) 555-0142</p>
      </div></section>
    </main>
    <footer className="demo-wrap demo-footer"><span>Modern Beauty Studio · Fictional business</span><Link href="/portfolio">Built by Madeye.cloud <ArrowUpRight size={15} /></Link></footer>
  </div>;
}
