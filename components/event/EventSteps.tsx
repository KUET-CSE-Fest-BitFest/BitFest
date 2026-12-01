"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHead from "@/components/ui/SectionHead";
import type { EventPage } from "@/lib/eventPages";

gsap.registerPlugin(ScrollTrigger);

/* How to participate: the contest's stages from registration to the final. The timeline draws itself as you scroll, in the hero's signal language: a lit trace grows
   down the track (deep rust behind, orange at the head) carrying a comet-like signal; each stage's pad
   ignites as the signal reaches it (an ember core, a ring that pulses out once, a short leader to its
   text), and stages ahead stay dim until reached. Everything moves by transform and opacity. */

const PAD = 13; // a stage's pad centre, from the top of the stage

export default function EventSteps({ page, n }: { page: EventPage; n: string }) {
  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const headRef = useRef<HTMLSpanElement>(null);
  const trackRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const list = listRef.current, fill = fillRef.current, head = headRef.current, track = trackRef.current;
    if (!list || !fill || !head || !track) return;
    const items = [...list.querySelectorAll<HTMLLIElement>(":scope > li")];
    // Pad centres, measured on resize only (never read while scrolling).
    let tops: number[] = [], end = 0;
    const measure = () => {
      tops = items.map((li) => li.offsetTop + PAD);
      end = tops[tops.length - 1];
      const len = `${Math.max(0, end - PAD)}px`;
      track.style.height = len;
      fill.style.height = len;
    };
    let lastP = 0;
    const light = (p: number) => {
      lastP = p;
      const y = PAD + p * (end - PAD);
      let cur = -1;
      items.forEach((li, i) => {
        const on = y >= tops[i] - 1;
        if (on) cur = i;
        if (li.dataset.on !== String(on)) li.dataset.on = String(on);
      });
      items.forEach((li, i) => {
        const c = String(i === cur && p > 0.001 && p < 0.999);
        if (li.dataset.current !== c) li.dataset.current = c;
      });
      head.style.transform = `translateY(${y}px)`;
      head.style.opacity = p > 0.003 && p < 0.997 ? "1" : "0";
    };
    measure();
    const ro = new ResizeObserver(() => { measure(); light(lastP); });
    ro.observe(list);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fill.style.transform = "scaleY(1)";
      light(1);
      return () => ro.disconnect();
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(fill, { scaleY: 0 }, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: list, start: "top 70%", end: "bottom 62%", scrub: 0.6, onUpdate: (st) => light(st.progress) },
      });
      items.forEach((li) => {
        gsap.from(li.querySelector("[data-body]"), {
          opacity: 0, x: 32, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: li, start: "top 88%", once: true },
        });
      });
    }, list);
    return () => { ctx.revert(); ro.disconnect(); };
  }, []);

  return (
    <section id="how" className="relative scroll-mt-20 overflow-x-clip py-14 md:py-20">
      <div className="mx-auto grid max-w-[1100px] gap-8 px-6 md:px-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        {/* The heading on the left (it scrolls with the page), the stages on the right; stacked on phones. */}
        <div>
          <SectionHead align="left" n={n} eyebrow="How to participate" title="From registration to the final" sub="Register online while registration is open (it opens soon and closes on 19 January 2027), then follow these stages." />
        </div>
        <div id="timeline" className="w-full scroll-mt-28">
          <ol ref={listRef} className="event-timeline relative">
            {/* The track runs from the first pad to the last; the lit part warms from rust to orange at the head. */}
            <span ref={trackRef} aria-hidden className="absolute left-[8px] w-[2px] rounded-full bg-[rgba(219,231,238,0.09)]" style={{ top: PAD }} />
            <span ref={fillRef} aria-hidden className="tl-fill absolute left-[8px] w-[2px] origin-top rounded-full" style={{ top: PAD, transform: "scaleY(0)" }} />
            <span ref={headRef} aria-hidden className="tl-head absolute left-[9px] top-0 opacity-0"><i className="tl-tail" /><b className="tl-core" /></span>
            {page.timeline.map((t, i) => (
              <li key={t.t} data-on="false" data-current="false" className="relative pb-7 pl-12 last:pb-0">
                <span aria-hidden className="tl-pad absolute left-0 top-[4px] grid h-[18px] w-[18px] place-items-center rounded-full">
                  <span className="tl-ring" />
                  <span className="tl-dot" />
                </span>
                <span aria-hidden className="tl-lead absolute left-[24px] top-[13px] h-px w-[18px]" />
                <div data-body>
                  <div className="tl-text flex flex-col gap-1">
                    <span className="tl-when text-[13px] font-medium tabular-nums">Stage {String(i + 1).padStart(2, "0")} · {t.when}</span>
                    <span className="text-[20px] font-semibold leading-tight tracking-[-0.02em]">{t.t}</span>
                    <span className="max-w-[460px] text-[16px] leading-relaxed text-soft">{t.d}</span>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
