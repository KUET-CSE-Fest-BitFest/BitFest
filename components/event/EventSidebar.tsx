"use client";

import { useEffect, useRef, useState } from "react";
import { categories, fest } from "@/lib/fest";
import KuetLogo from "@/components/redesign/ui/KuetLogo";
import { Button } from "@/components/redesign/ui/Button";

/* The site's navigation on the landing page and every contest page: one lit panel down the left, like the hero chip's board. The ten
   contests hang off a circuit trace as pins; the one you are on is lit green. The fest's home-page links and Register sit at the foot.
   Phones get a top bar whose menu slides the same panel in from the left. */

const HOME = [
  { href: "/#hero", label: "Home" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#partners", label: "Partners" },
];

/** `links`: the page links (Home, Dates…) in the foot. Off in the wide-screen panel, where they sit in the top bar. */
function Panel({ slug, register, onPick, links = true }: { slug?: string; register: { href: string; label: string }; onPick?: () => void; links?: boolean }) {
  const list = useRef<HTMLElement>(null);
  // On short screens the list scrolls: bring the contest you are on into view inside it.
  useEffect(() => {
    const nav = list.current, cur = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !cur) return;
    const n = nav.getBoundingClientRect(), c = cur.getBoundingClientRect();
    if (c.bottom > n.bottom) nav.scrollTop += c.top - n.top - n.height / 2 + c.height / 2;
  }, []);
  return (
    <div className="es-ring flex h-full w-full">
      <div className="es-well flex min-h-0 w-full flex-col">
        <a href="/" onClick={onPick} aria-label={`${fest.name} ${fest.year}, 4th KUET CSE Innovation Festival 2027, home`} className="es-head flex flex-col items-start gap-3 px-4 pb-3 pt-4">
          {/* Only KUET's crest up here: the BitFest logo sits on the hero's chip. */}
          <span className="ml-1 flex items-center">
            <KuetLogo className="h-[44px] w-auto" />
          </span>
        </a>

        <nav ref={list} aria-label="Contests" data-lenis-prevent className="es-scroll min-h-0 flex-1 overflow-y-auto px-3 pb-4 pt-4">
          {/* The 9 categories as headings (not links), each with its contests on its own short trace. */}
          <div className="flex flex-col gap-3">
            {categories.map((c, ci) => (
              <section key={c.name} aria-label={c.name}>
                <p className="flex items-baseline gap-2 px-2 pb-1 text-[12.5px] font-semibold text-soft">
                  <span className="tabular-nums text-dim">{ci + 1}.</span>{c.name}
                </p>
                <ul className="es-rail relative flex flex-col gap-0.5">
                  {c.events.map((e) => {
                    const here = e.slug === slug;
                    return (
                      <li key={e.slug} className="relative">
                        <a href={here ? "#hero" : `/events/${e.slug}`} onClick={onPick} aria-current={here ? "page" : undefined} className="es-pin group relative flex flex-col gap-0.5 rounded-[10px] py-[8px] pl-9 pr-2" data-on={here}>
                          <span aria-hidden className="es-dot" />
                          <span className={`text-[14.5px] font-semibold leading-[1.25] tracking-[-0.01em] transition-colors ${here ? "text-orange" : "text-cream-hi group-hover:text-ink"}`}>{e.name}</span>
                          <span className="text-[11.5px] tabular-nums text-muted">{e.day === "Online" ? "Online" : `Final ${e.day}`}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </nav>

        <div className="es-foot flex flex-col gap-3.5 px-5 pb-5 pt-4">
          {links && (
            <ul className="flex justify-between gap-2 text-[13px] font-medium">
              {HOME.map((l) => (
                <li key={l.href}><a href={l.href} onClick={onPick} className="text-muted transition-colors hover:text-ink">{l.label}</a></li>
              ))}
            </ul>
          )}
          <Button href={register.href} size="sm" className="nav-btn es-cta">Register</Button>
        </div>
      </div>
    </div>
  );
}

/** `mobileOnly`: just the phone and tablet bar and its menu (the landing page keeps its own top nav on
    wide screens). */
export default function EventSidebar({ slug, register, mobileOnly = false }: { slug?: string; register: { href: string; label: string }; mobileOnly?: boolean }) {
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  // While the menu is open the page under it stays still (smooth scroll paused, page scroll locked),
  // focus moves into the menu, Escape closes it, and focus returns to the menu button after.
  useEffect(() => {
    if (!open) return;
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    const root = document.documentElement;
    const prev = root.style.overflow;
    lenis?.stop();
    root.style.overflow = "hidden";
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = prev;
      lenis?.start();
      menuBtn.current?.focus({ preventScroll: true });
    };
  }, [open]);
  // A link in the menu: unlock the page first, in the same tap, so an in-page link can glide to its
  // section (smooth scroll ignores scrollTo while paused), then close.
  const pick = () => {
    document.documentElement.style.overflow = "";
    (window as unknown as { __lenis?: { start(): void } }).__lenis?.start();
    setOpen(false);
  };
  // Leaving for a wider screen with the menu open: close it, so the page is never left locked.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => { if (mq.matches) setOpen(false); };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      {/* Wide screens: the panel stays put down the left. */}
      {!mobileOnly && (
        <>
          <aside className="es-side fixed bottom-4 left-4 top-4 z-50 hidden w-[272px] lg:flex">
            <Panel slug={slug} register={register} links={false} />
          </aside>
          {/* The page links in a bar along the top, centred over the page to the panel's right. */}
          <div className="pointer-events-none fixed left-[304px] right-0 top-4 z-40 hidden justify-center lg:flex">
            <nav aria-label="Pages" className="es-topnav pointer-events-auto flex items-center gap-1 rounded-[14px] p-1.5">
              {HOME.map((l) => (
                <a key={l.href} href={l.href} className="rounded-[10px] px-4 py-2 text-[15px] font-medium text-soft transition-colors hover:bg-white/[0.06] hover:text-ink">{l.label}</a>
              ))}
            </nav>
          </div>
        </>
      )}

      {/* Phones and tablets: a top bar; the menu slides the same panel in. */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/95 lg:hidden">
        <div className="flex h-[72px] items-center justify-between px-6 md:px-14">
          <a href="/" aria-label={`${fest.name} ${fest.year} home`} className="flex items-center"><KuetLogo className="h-[40px] w-auto" /></a>
          <div className="flex items-center gap-3">
            <Button href={register.href} size="sm" className="nav-btn">Register</Button>
            <button ref={menuBtn} type="button" aria-expanded={open} aria-controls="event-menu" aria-label="Contests and pages" onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-[10px] border border-line-2 text-ink">
              <svg aria-hidden width="18" height="18" viewBox="0 0 18 18"><path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="1.6" /></svg>
            </button>
          </div>
        </div>
      </header>
      <div id="event-menu" role="dialog" aria-modal="true" aria-label="Contests and pages" data-lenis-prevent className="es-drawer fixed inset-0 z-[60] lg:hidden" data-open={open} aria-hidden={!open} inert={!open}>
        <button type="button" tabIndex={-1} aria-label="Close menu" className="absolute inset-0 bg-[#02060d]/60" onClick={() => setOpen(false)} />
        <div className="es-drawer-panel absolute bottom-3 left-3 top-3 w-[min(320px,calc(100vw-24px))]">
          <button ref={closeBtn} type="button" onClick={() => setOpen(false)} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-[10px] text-muted hover:text-ink">
            <svg aria-hidden width="16" height="16" viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" /></svg>
          </button>
          <Panel slug={slug} register={register} onPick={pick} />
        </div>
      </div>
    </>
  );
}
