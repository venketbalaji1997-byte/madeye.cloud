"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { nav } from "@/lib/content";
import { Brand } from "./brand";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="wrap header-inner">
      <Brand onClick={() => setOpen(false)} />
      <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-nav"
        aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav id="site-nav" className={open ? "main-nav is-open" : "main-nav"} aria-label="Main navigation"
        onKeyDown={(event) => { if (event.key === "Escape") { setOpen(false); document.querySelector<HTMLButtonElement>(".menu-toggle")?.focus(); } }}>
        {nav.map(([href, label]) => <Link key={href} href={href} aria-current={path === href ? "page" : undefined}
          onClick={() => setOpen(false)}>{label}</Link>)}
        <Link className="button header-mobile-cta" href="/contact" onClick={() => setOpen(false)}>Get your website <ArrowUpRight size={16} /></Link>
      </nav>
      <Link className="button header-cta" href="/contact">Get your website <ArrowUpRight size={15} /></Link>
    </div>
  </header>;
}
