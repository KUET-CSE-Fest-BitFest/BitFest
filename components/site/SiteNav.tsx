"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import BitfestLogo from "@/components/redesign/ui/BitfestLogo";
import CseAssociationLogo from "@/components/redesign/ui/CseAssociationLogo";
import CseLogo from "@/components/redesign/ui/CseLogo";
import KuetLogo from "@/components/redesign/ui/KuetLogo";
import { fest } from "@/lib/fest";
import Drawer from "./Drawer";
import Icon from "./Icons";

/* The site's one navigation bar, the same six links in the same order on every page: brand on the left,
   links in the middle, Register on the right. KUET's crest leads every page, then the CSE logo, the CSE
   Association and BitFest. On the home page the CSE logo leads the title, and docks here as that scrolls away. Below 1200px the links move into a menu. */

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/#dates", label: "Schedule" },
  { href: "/#sponsors", label: "Sponsors" },
  { href: "/contact", label: "Contact" },
  { href: "/about", label: "About" },
];

export default function SiteNav() {
  const path = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  // On the home page the CSE logo leads the title; it docks here once that one has scrolled away.
  const [docked, setDocked] = useState(false);
  useEffect(() => {
    const mark = path === "/" ? document.getElementById("cse-mark") : null;
    if (!mark) return;
    const io = new IntersectionObserver(([x]) => setDocked(!x.isIntersecting), { rootMargin: "-68px 0px 0px" });
    io.observe(mark);
    return () => io.disconnect();
  }, [path]);
  // On the home page, Schedule and Sponsors are sections of it: the bar marks the one being read.
  // - Sponsors, while its section crosses the upper part of the window.
  // - Schedule (the dates in the ledger, on the first screen), once it is asked for with #dates and
  //   until it scrolls out of view; otherwise that first screen is Home.
  const [section, setSection] = useState<"" | "dates" | "sponsors">("");
  useEffect(() => {
    if (path !== "/") { setSection(""); return; }
    // Next.js changes the hash without a hashchange event, so the hash is read on every check.
    let hash = location.hash, want = hash === "#dates", raf = 0;
    const spy = () => {
      raf = 0;
      if (location.hash !== hash) { hash = location.hash; want = hash === "#dates"; }
      const line = innerHeight * 0.4, nav = 68;
      const sp = document.getElementById("sponsors")?.getBoundingClientRect();
      const dt = document.getElementById("dates")?.getBoundingClientRect();
      if (want && dt && (dt.bottom < nav || dt.top > innerHeight)) want = false;
      setSection(sp && sp.top < line && sp.bottom > line ? "sponsors" : want ? "dates" : "");
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(spy); };
    const later = () => setTimeout(queue, 0);
    spy();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    addEventListener("hashchange", queue);
    addEventListener("click", later);
    return () => { removeEventListener("scroll", queue); removeEventListener("resize", queue); removeEventListener("hashchange", queue); removeEventListener("click", later); if (raf) cancelAnimationFrame(raf); };
  }, [path]);
  const current = (href: string) => {
    if (path === "/" && href.startsWith("/#")) return href === `/#${section}` ? ("location" as const) : undefined;
    if (href === "/" && path === "/") return section ? undefined : ("page" as const);
    return href === path ? ("page" as const) : href === "/events" && path.startsWith("/events/") ? ("true" as const) : undefined;
  };
  return (
    <>
      <header className="bf-nav">
        <div className="bf-nav-in">
          <div className="bf-nav-brand">
            <a href="/" className="bf-brand" aria-label={`${fest.name} ${fest.year}, ${fest.edition}, home`}>
              <KuetLogo className="bf-brand-kuet" />
              <span aria-hidden className="bf-brand-bar" />
              <span className="bf-dock" data-on={path !== "/" || docked}>
                <CseLogo alt="" className="bf-brand-cse" />
                <span aria-hidden className="bf-brand-bar" />
              </span>
              <CseAssociationLogo tone="ink" className="bf-brand-assoc" />
              <span aria-hidden className="bf-brand-bar" />
              <BitfestLogo tone="ink" alt="" className="bf-brand-bit" />
            </a>
          </div>
          <nav aria-label="Main" className="bf-nav-links">
            {LINKS.map((l) => <a key={l.href} href={l.href} aria-current={current(l.href)} className="bf-nav-link">{l.label}</a>)}
          </nav>
          <div className="bf-nav-side">
            <a href="/#register" className="bf-btn bf-btn-sm">Register</a>
            <button type="button" className="bf-menu-btn" aria-label="Open menu" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(true)}><Icon name="menu" size={22} /></button>
          </div>
        </div>
      </header>
      <Drawer id="site-menu" label="Menu" open={open} onClose={() => setOpen(false)} closeAt={1200}>
        <nav aria-label="Menu">
          {LINKS.map((l) => <a key={l.href} href={l.href} aria-current={current(l.href)} className="bf-drawer-link">{l.label}</a>)}
        </nav>
      </Drawer>
    </>
  );
}
