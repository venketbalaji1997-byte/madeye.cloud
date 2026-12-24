import Link from "next/link";
import { ArrowRight, ArrowUpRight, Coffee, Dumbbell, Scissors, Store, BriefcaseBusiness } from "lucide-react";
import { Benefits, ContactCta, Faq, Process, Services, Site } from "@/components/site";
import { Enter } from "@/components/motion";
import { HeroArt, Work } from "@/components/work";
import { pageMetadata } from "@/lib/seo";

export const metadata = { ...pageMetadata("Websites for small businesses", "Mobile-friendly business websites, online booking, portfolios, and landing pages built for small businesses.", "/"), title: { absolute: "Madeye.cloud | Websites for small businesses" } };

const industries = [[Store, "Local businesses"], [Coffee, "Cafés & restaurants"], [Scissors, "Salons & beauty"], [Dumbbell, "Fitness & wellness"], [BriefcaseBusiness, "Independent pros"]] as const;

export default function Home() {
  return <Site>
    <section className="hero"><div className="wrap hero-inner">
      <Enter className="hero-content">
        <p className="hero-label"><span /> Web design for small businesses</p>
        <h1>Your business deserves a <em>better website.</em></h1>
        <p className="hero-description">We design and build professional websites that help small businesses get found, win enquiries, and take bookings.</p>
        <div className="hero-actions">
          <Link className="button button-mint" href="/contact">Get your website <ArrowRight size={18} /></Link>
          <Link className="button button-ghost" href="/portfolio">Explore our work <ArrowUpRight size={17} /></Link>
        </div>
      </Enter>
      <Enter className="hero-visual" delay={0.1} fade><HeroArt /></Enter>
    </div></section>
    <div className="industry-strip"><div className="wrap industry-inner">
      <span className="industry-label">Built for</span>{industries.map(([Icon, label]) => <span key={label}><Icon size={17} />{label}</span>)}
    </div></div>
    <Services /><Work /><Benefits /><Process /><Faq /><ContactCta />
  </Site>;
}
