import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import "../demo.css";

export const metadata = pageMetadata("Daybreak Coffee website demo", "Explore a sample café website with a short menu, hours, and visitor information.", "/demos/cafe");

export default function Cafe() {
  return <div className="demo-site cafe">
    <div className="demo-banner"><Link href="/portfolio"><ArrowLeft size={14} /> Madeye.cloud portfolio</Link><span>Sample café website</span></div>
    <header className="demo-wrap demo-header"><a className="studio-brand" href="#main">Daybreak<span>.</span></a>
      <nav aria-label="Café navigation"><a href="#menu">Menu</a><a href="#visit">Visit</a></nav>
      <a className="demo-button" href="#visit">Plan a visit <ArrowUpRight size={16} /></a></header>
    <main id="main">
      <section className="demo-wrap demo-hero"><div><span className="demo-kicker">Daybreak Coffee</span><h1>A good start to your day.</h1>
        <p>Specialty coffee, warm pastries, and a quiet corner to watch the neighbourhood wake up.</p>
        <a href="#menu" className="demo-button">See the menu <ArrowUpRight size={16} /></a></div>
        <div className="demo-hero-photo"><Image src="/images/cafe.jpg" alt="A coffee and fresh croissant on a sunlit café counter" fill sizes="(max-width: 700px) 95vw, 650px" preload /></div></section>
      <section className="demo-section demo-wrap" id="menu"><span className="demo-kicker">Sample menu</span><h2>On the counter.</h2>
        <div className="treatment-grid">{[["Flat white", "4.50", "Double espresso with silky steamed milk."], ["Filter coffee", "3.50", "A rotating single-origin batch brew."], ["Butter croissant", "4", "Flaky, golden pastry baked each morning."], ["Marmalade toast", "6", "Sourdough, salted butter, and orange marmalade."]].map(([name, price, description]) =>
          <article key={name}><div><h3>{name}</h3><b>${price}</b></div><p>{description}</p></article>)}</div>
      </section>
      <section className="demo-section visit-section" id="visit"><div className="demo-wrap"><span className="demo-kicker">Visit · demo</span><h2>Find us on Linden Street.</h2><p>42 Linden Street, Portland, OR (fictional)</p><p>Weekdays 7 AM–3 PM · Weekends 8 AM–3 PM</p></div></section>
    </main>
    <footer className="demo-wrap demo-footer"><span>Daybreak Coffee · Fictional business</span><Link href="/portfolio">Built by Madeye.cloud <ArrowUpRight size={15} /></Link></footer>
  </div>;
}
