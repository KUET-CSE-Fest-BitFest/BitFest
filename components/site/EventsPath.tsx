"use client";

import { useEffect, useRef } from "react";
import { categories, fest, type FestEvent } from "@/lib/fest";
import ClubMark from "./ClubMark";

/* "All events" as a path: the nine categories as stops along an S-shaped gold line that draws itself as
   the page scrolls, ending at the festival on the KUET campus.

   - The line follows the scroll with easing, a gold head at its tip. A stop's dot and connector light up
     when the line reaches it.
   - A stop's text comes in once, as it enters the window (its events one after another), and then stays,
     so what is further down can always be read.
   - Everything is in the HTML and fully shown until the script has measured the page; under reduced
     motion it stays that way, with the line drawn in full. */

// Each event in two lines: its name, then who runs it and when. Team, fee and sponsor are on its page.
const when = (e: FestEvent) => (e.day === "Online" ? "Online" : `Final ${e.day}`);

type Dot = { li: HTMLElement; x: number; y: number; at: number };

export default function EventsPath() {
  const box = useRef<HTMLDivElement>(null);
  const base = useRef<SVGPathElement>(null);
  const lit = useRef<SVGPathElement>(null);
  const tip = useRef<SVGGElement>(null);

  useEffect(() => {
    const el = box.current!, svg = el.querySelector("svg")!, path = lit.current!, head = tip.current!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let table: { y: number; l: number }[] = [], total = 0, dots: Dot[] = [];
    let cur = 0, want = 0, raf = 0;

    // Length along the line at a given height (the table is in order of length, so of height).
    const lengthAt = (y: number) => {
      let l = 0;
      for (const t of table) { if (t.y <= y) l = t.l; else break; }
      return l;
    };

    // The line through every dot. Each bend leaves and arrives upright, so alternate sides make an S.
    const layout = () => {
      if (!el.isConnected) return; // a category was chosen before the fonts were ready
      const r = el.getBoundingClientRect();
      svg.setAttribute("viewBox", `0 0 ${r.width} ${r.height}`);
      const pts = [...el.querySelectorAll<HTMLElement>(".bf-stop-dot")].map((d) => {
        const b = d.getBoundingClientRect();
        return { li: d.closest("li") as HTMLElement, x: b.left + b.width / 2 - r.left, y: b.top + b.height / 2 - r.top, at: 0 };
      });
      if (!pts.length) return;
      let d = `M${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i], k = (b.y - a.y) * 0.5;
        d += ` C${a.x} ${a.y + k} ${b.x} ${b.y - k} ${b.x} ${b.y}`;
      }
      base.current!.setAttribute("d", d);
      path.setAttribute("d", d);
      total = path.getTotalLength();
      table = [];
      for (let i = 0; i <= 320; i++) {
        const l = (total * i) / 320;
        table.push({ y: path.getPointAtLength(l).y, l });
      }
      for (const p of pts) p.at = lengthAt(p.y + 0.5);
      dots = pts;
      path.style.strokeDasharray = `${total} ${total}`;
      if (still) cur = total;
      aim();
      paint();
    };

    // Where the line should reach: a little above the middle of the window, or the end once the page is
    // scrolled to its foot.
    const aim = () => {
      if (!total) return;
      const r = el.getBoundingClientRect();
      const atFoot = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      want = still || atFoot ? total : Math.min(total, lengthAt(window.innerHeight * 0.6 - r.top));
      if (!raf) raf = requestAnimationFrame(step);
    };
    const step = () => {
      raf = 0;
      const gap = want - cur;
      cur = Math.abs(gap) < 0.6 ? want : cur + gap * 0.14;
      paint();
      if (cur !== want) raf = requestAnimationFrame(step);
    };
    const paint = () => {
      path.style.strokeDashoffset = `${total - cur}`;
      for (const d of dots) d.li.toggleAttribute("data-on", cur >= d.at - 1);
      if (still || !total) return;
      const p = path.getPointAtLength(cur);
      head.style.transform = `translate(${p.x}px, ${p.y}px)`;
      head.style.opacity = cur > 2 && cur < total - 2 ? "1" : "0";
    };

    // Each stop's text comes in once, as it enters the window.
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) { e.target.setAttribute("data-seen", ""); io.unobserve(e.target); }
    }, { rootMargin: "0px 0px -10% 0px" });

    layout();
    if (!still) {
      el.querySelectorAll(".bf-stop").forEach((s) => io.observe(s));
      el.setAttribute("data-armed", "");
    }
    const ro = new ResizeObserver(layout);
    ro.observe(el);
    window.addEventListener("scroll", aim, { passive: true });
    window.addEventListener("resize", aim);
    document.fonts?.ready.then(layout);
    return () => { ro.disconnect(); io.disconnect(); window.removeEventListener("scroll", aim); window.removeEventListener("resize", aim); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={box} className="bf-path">
      <svg aria-hidden className="bf-path-svg" preserveAspectRatio="none">
        <path ref={base} className="bf-path-base" />
        <path ref={lit} className="bf-path-lit" />
        <g ref={tip} className="bf-path-tip" style={{ opacity: 0 }}>
          <circle r="11" className="bf-path-halo" />
          <circle r="5" className="bf-path-head" />
        </g>
      </svg>
      <ol className="bf-stops">
        {categories.map((c, i) => (
          <li key={c.name} className="bf-stop" data-side={i % 2 ? "r" : "l"}>
            <span aria-hidden className="bf-stop-dot" />
            <span aria-hidden className="bf-stop-wire" />
            <div className="bf-stop-body">
              <h2>{c.name}</h2>
              <ul>
                {c.events.map((e, k) => (
                  <li key={e.slug} style={{ ["--k" as string]: k }}>
                    <a href={`/events/${e.slug}`} className="bf-stop-ev">
                      <b>{e.name}</b>
                      <ClubMark e={e} plain extra={when(e)} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
        <li className="bf-stop bf-stop-end" data-side="c">
          <span aria-hidden className="bf-stop-dot" />
          <div className="bf-stop-body">
            <h2>{fest.name} {fest.year} at KUET</h2>
            <p>{fest.dates} · {fest.venue}</p>
          </div>
        </li>
      </ol>
    </div>
  );
}
