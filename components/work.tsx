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

const projects = [
  { name: "Modern Beauty Studio", category: "Booking website", href: "/demos/booking",
    description: "A salon website that lets clients browse treatments, meet the team, and book a time in a few taps.", image: "/images/studio.jpg", alt: "Warm salon interior with arched mirrors and tan styling chairs" },
  { name: "Daybreak Coffee", category: "Local business website", href: "/demos/cafe",
    description: "A neighbourhood café site with a short menu, opening hours, and everything visitors need to plan a visit.", image: "/images/cafe.jpg", alt: "Coffee and croissant in the morning light at a café counter" },
];

export function Work({ full = false }: { full?: boolean }) {
  return <section className="section work-section"><div className="wrap">
    {!full && <Reveal className="section-heading work-heading"><div><span className="eyebrow">Our work</span><h2>See what we can build.</h2></div>
      <Link className="text-link" href="/portfolio">View all work <ArrowUpRight size={17} /></Link></Reveal>}
    <div className={full ? "project-list full" : "project-list"}>
      {(full ? projects : projects.slice(0, 1)).map((project) => <article className="project" key={project.href}>
        <div className="project-image">{full
          ? <Image src={project.image} alt={project.alt} fill sizes="(max-width: 700px) 92vw, 560px" />
          : <StudioPreview />}</div>
        <div className="project-content"><span className="eyebrow">{project.category} demo</span><h3>{project.name}</h3>
          <p>{project.description}</p><Link className="button button-outline" href={project.href}>View demo <ArrowUpRight size={17} /></Link></div>
      </article>)}
    </div>
  </div></section>;
}
