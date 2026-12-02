"use client";

import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type ReactNode } from "react";
import BitfestLogo from "@/components/redesign/ui/BitfestLogo";
import { whoCanEnter } from "@/lib/eventDetails";
import { categories, eventSponsor, events, isOnline, schedule, type FestEvent } from "@/lib/fest";
import ChipArt from "./ChipArt";
import Icon from "./Icons";

/* The festival as one chip: 14 events wired to the BitFest logo. The lit event is on the card under it:
   enough to decide whether to open its page. The chip steps through the events by itself; a choice by the visitor holds that event for 15 s, then it
   carries on. It also waits while they point at it, tab into it, or look elsewhere. */

const N = events.length;
const HALF = Math.ceil(N / 2);
const STEP = 6000;
// After a visitor picks an event, the chip holds it this long (time to read its card), then carries on by
// itself, wherever the pointer is.
const RESUME = 8000;

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Keeps a time range on one line. */
const whole = (t = "") => t.replace(/\d+ [ap]m( – \d+ [ap]m)?/g, (m) => m.replace(/ /g, " "));
/** The fee as a pill; the event page has every part of it. */
const feePill = (e: FestEvent) => {
  if (e.slug === "gaming") return "From BDT 300";
  if (e.fee.includes("Free prelim")) return "Free prelim";
  return e.fee.match(/BDT [\d,]*\d/)?.[0] ?? e.fee;
};
const teamPill = (e: FestEvent) => (e.slug === "gaming" ? "1–5 players" : e.team === "1" ? "Solo" : `Team up to ${e.team.match(/\d/)?.[0]}`);

function Banner({ e, show }: { e: FestEvent; show: boolean }) {
  const final = schedule[e.slug]?.find((m) => m.kind === "final");
  const who = whoCanEnter(e).short;
  const pills = [
    { k: isOnline(e) ? "Online, entries due" : "Final", v: isOnline(e) ? "Due 25 Jan" : `Final ${e.day}` },
    { k: "Team", v: teamPill(e) },
    { k: "Fee", v: feePill(e) },
    { k: "Places", v: e.onsite === "Open" ? "No limit" : e.onsite },
  ];
  return (
    <>
      <a href={e.href} className="bf-bn-art" tabIndex={-1} aria-hidden>
        {/* Drawn from the BitFest 2025 posters (public/banners); loaded as its turn comes. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {show && <img src={`/banners/${e.slug}-md.webp`} srcSet={`/banners/${e.slug}-md.webp 960w, /banners/${e.slug}.webp 1600w`} sizes="(min-width: 1240px) 450px, (min-width: 640px) 620px, 100vw" width={1600} height={900} alt="" decoding="async" />}
      </a>
      <dl className="bf-bn-pills">{pills.map((p) => <div key={p.k}><dt className="sr-only">{p.k}</dt><dd>{p.v}</dd></div>)}</dl>
      <div className="bf-bn-foot">
        <div>
          <h3>{e.name}</h3>
          <p>{who === "Open to everyone" ? who : `For ${who.replace(/^./, (c) => c.toLowerCase())}`}. {isOnline(e) ? "Online only." : whole(final?.label ?? "") + "."}{eventSponsor[e.slug] && ` Sponsored by ${eventSponsor[e.slug]}.`}</p>
        </div>
        <a href={e.href} className="bf-btn">View event<span className="sr-only">: {e.name}</span></a>
      </div>
    </>
  );
}

export default function EventChip({ counts, dates }: { counts: ReactNode; dates: ReactNode }) {
  const [active, setActive] = useState(0);
  // The rosette behind the chip has 14 lobes: it turns one lobe for each event, the short way round.
  const [turn, setTurn] = useState(0);
  const was = useRef(0);
  // `calmed`: the visitor asks for less motion, so the chip never steps by itself. `held`: a recent choice.
  const [calmed, setCalmed] = useState(true);
  const [held, setHeld] = useState(false);
  const [focus, setFocus] = useState(false);
  const [seen, setSeen] = useState(false);
  const [shown, setShown] = useState(true);
  const [said, setSaid] = useState("");
  // Banners already shown, plus the next one, so a swap never waits for its picture.
  const [loaded, setLoaded] = useState(() => new Set([0]));
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const running = !calmed && !held && !focus && seen && shown;

  // Plays from the start unless the visitor asks for less motion; only while on screen in a visible tab.
  useEffect(() => {
    setCalmed(calm());
    const io = new IntersectionObserver(([x]) => setSeen(x.isIntersecting), { rootMargin: "-25% 0px" });
    if (root.current) io.observe(root.current);
    const vis = () => setShown(!document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", vis); };
  }, []);
  useEffect(() => {
    if (!held) return;
    const id = window.setTimeout(() => setHeld(false), RESUME);
    return () => window.clearTimeout(id);
  }, [held, active]);
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % N), STEP);
    return () => window.clearTimeout(id);
  }, [running, active]);

  useEffect(() => {
    const d = ((active - was.current + N + HALF) % N) - HALF;
    was.current = active;
    setTurn((t) => t + d);
  }, [active]);
  useEffect(() => { if (seen) setLoaded((s) => new Set(s).add(active).add((active + 1) % N)); }, [seen, active]);

  const choose = (i: number) => {
    const k = (i + N) % N;
    setHeld(true);
    setActive(k);
    setSaid(`${events[k].name}, event ${k + 1} of ${N}`);
    return k;
  };
  const press = (i: number) => {
    choose(i);
    // Stacked layout: bring the card into view when the chip has pushed it off screen.
    const r = card.current?.getBoundingClientRect();
    if (r && r.top > window.innerHeight - 220) card.current!.scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" });
  };
  const onKey = (ev: KeyboardEvent) => {
    const to = { ArrowDown: active + 1, ArrowUp: active - 1, ArrowRight: active + HALF, ArrowLeft: active - HALF, Home: 0, End: N - 1 }[ev.key];
    if (to === undefined) return;
    ev.preventDefault();
    tabs.current[choose(to)]?.focus({ preventScroll: true });
  };
  const hold = {
    // Only keyboard focus holds it: a click leaves focus on the name, and the hold after a click ends by itself.
    onFocus: (ev: FocusEvent) => setFocus(ev.target instanceof Element && ev.target.matches(":focus-visible")),
    onBlur: () => setFocus(false),
  };

  const pins = (from: number, to: number, side: "l" | "r") => (
    <div role="presentation" className={`bf-pins bf-pins-${side}`}>
      {events.slice(from, to).map((e, k) => {
        const i = from + k, on = i === active;
        return (
          <button key={e.slug} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`pin-${e.slug}`} aria-controls={`card-${e.slug}`} aria-selected={on} tabIndex={on ? 0 : -1} className="bf-pin" onClick={() => press(i)}>
            <span className="bf-pin-name">{e.label}</span>
            <span aria-hidden className="bf-pin-dot" />
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="bf-stage">
      {counts}
      <section ref={root} id="events" aria-labelledby="events-h" className="bf-stage-chip">
        <div className="bf-dp-head">
          <h2 id="events-h">{N} events in {categories.length} categories</h2>
          <div className="bf-ps-ctl" role="group" aria-label="Event cards">
            <button type="button" aria-label="Previous event" onClick={() => choose(active - 1)}><Icon name="prev" /></button>
            <span className="bf-ps-n">{active + 1} of {N}</span>
            <button type="button" aria-label="Next event" onClick={() => choose(active + 1)}><Icon name="next" /></button>
          </div>
        </div>
          <div className="bf-chip" {...hold}>
            <span aria-hidden className="bf-rosette"><span style={{ transform: `rotate(${turn * (360 / N)}deg)` }} /></span>
            <ChipArt active={active} />
            <div className="bf-chip-lid"><BitfestLogo tone="light" priority={false} className="bf-chip-logo" /></div>
            <div role="tablist" aria-label="Events" aria-orientation="vertical" className="bf-chip-names" onKeyDown={onKey}>
              {pins(0, HALF, "l")}
              {pins(HALF, N, "r")}
            </div>
          </div>
      </section>
      <div ref={card} className="bf-bn">
        <div className="bf-bn-stack" {...hold}>
          {events.map((e, i) => (
            <div key={e.slug} role="tabpanel" id={`card-${e.slug}`} aria-labelledby={`pin-${e.slug}`} data-on={i === active} inert={i !== active}><Banner e={e} show={i === active || loaded.has(i)} /></div>
          ))}
        </div>
      </div>
      {dates}
      <p className="sr-only" role="status">{said}</p>
    </div>
  );
}
