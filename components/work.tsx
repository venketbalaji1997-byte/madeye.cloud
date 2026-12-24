import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Check, Globe2, MousePointer2 } from "lucide-react";
import { Reveal } from "./motion";

export function StudioPreview() {
  return <div className="studio-preview" aria-hidden="true">
    <div className="browser-chrome"><span /><span /><span /><div><Globe2 size={9} /> madeye.cloud / demos / booking</div></div>
    <div className="preview-nav"><strong>modern<span>.</span></strong><div>Services <span>Our team</span> <b>Book a visit</b></div></div>
    <div className="preview-screen">
      <Image src="/images/studio.jpg" alt="" fill sizes="(max-width: 700px) 85vw, 550px" />
      <div className="preview-copy"><small>MODERN BEAUTY STUDIO</small><strong>Good hair.<br />Better days.</strong><span>Book an appointment <ArrowUpRight size={10} /></span></div>
    </div>
  </div>;
}

export function HeroArt() {
  return <div className="hero-art" aria-hidden="true">
    <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
    <div className="art-sparkle sparkle-one">✦</div><div className="art-sparkle sparkle-two">✦</div>
    <StudioPreview />
    <div className="booking-float"><span className="float-icon"><CalendarDays size={19} /></span>
      <div><strong>Appointment booked</strong><small>Haircut & style · 10:30 AM</small></div><Check className="float-check" size={16} /></div>
    <div className="art-caption"><MousePointer2 size={13} /> A website built to take bookings</div>
  </div>;
}

export function Work({ full = false }: { full?: boolean }) {
  return <section className="section work-section"><div className="wrap">
    {!full && <Reveal className="section-heading work-heading"><div><span className="eyebrow">Our work</span><h2>See what we build.</h2></div>
      <Link className="text-link" href="/portfolio">View all work <ArrowUpRight size={17} /></Link></Reveal>}
    <div className="project-list">
      <article className="project">
        <div className="project-image kaarigai-preview">
          <Image src="/images/kaarigai-logo.webp" alt="Kaarigai Designs clothing brand logo" width={220} height={220} />
        </div>
        <div className="project-content">
          <span className="eyebrow">Client website</span><h3>Kaarigai Designs</h3>
          <p>A website for a made-to-measure bridal and ethnic wear studio, showcasing custom aari work, blouses, and lehengas.</p>
          <a className="button button-outline" href="https://kaarigai.vercel.app/">Visit client website <ArrowUpRight size={17} /></a>
        </div>
      </article>
      <article className="project">
        <div className="project-image">
          <Image src="/images/studio.jpg" alt="Salon interior with arched mirrors and tan styling chairs" fill sizes="(max-width: 700px) 92vw, 590px" />
        </div>
        <div className="project-content">
          <span className="eyebrow">Booking website demo</span><h3>Modern Beauty Studio</h3>
          <p>A salon website that lets clients browse treatments, meet the team, and book a time in a few taps.</p>
          <Link className="button button-outline" href="/demos/booking">View demo <ArrowUpRight size={17} /></Link>
        </div>
      </article>
    </div>
  </div></section>;
}
