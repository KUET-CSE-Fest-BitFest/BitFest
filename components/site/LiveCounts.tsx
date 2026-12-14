"use client";

import { useEffect, useState } from "react";
import { fest, SHOW_PRIZES } from "@/lib/fest";

/* Participants and universities so far, and the prize pool ("Coming soon" while SHOW_PRIZES is off).

   With fest.countsUrl set, the counts come from there: a good reply replaces the figures and a failed
   refresh keeps them. Until then the page shows sample figures (fest.sampleCounts) that go up by one on
   each visit, kept in the visitor's own browser. They are placeholders: set countsUrl before launch. */

type Counts = { participants: number; universities: number };
const whole = (v: unknown) => (typeof v === "number" && Number.isSafeInteger(v) && v >= 0 ? v : undefined);
const EVERY = 60_000;
const KEY = "bitfest-sample-visits";
const URL_: string = fest.countsUrl;
const LIVE = URL_ !== "";

function useCounts() {
  const [counts, setCounts] = useState<Partial<Counts>>(LIVE ? {} : fest.sampleCounts);
  const [ticked, setTicked] = useState(false);
  useEffect(() => {
    if (LIVE) return;
    let visits = 0;
    try { visits = Math.min(Math.max(Math.trunc(Number(localStorage.getItem(KEY))) || 0, 0), 9999); } catch { /* storage blocked: start from the base */ }
    const at = (n: number) => ({ participants: fest.sampleCounts.participants + n, universities: fest.sampleCounts.universities + n });
    setCounts(at(visits));
    // A moment later this visit is counted, so the change can be seen.
    const id = window.setTimeout(() => {
      setCounts(at(visits + 1));
      setTicked(true);
      try { localStorage.setItem(KEY, String(visits + 1)); } catch { /* storage blocked */ }
    }, 1400);
    return () => window.clearTimeout(id);
  }, []);
  useEffect(() => {
    if (!LIVE) return;
    const stop = new AbortController();
    let last = 0;
    const load = async () => {
      if (document.hidden || Date.now() - last < EVERY - 500) return;
      last = Date.now();
      try {
        const res = await fetch(URL_, { signal: stop.signal, cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer" });
        if (!res.ok) return;
        const d = (await res.json()) as Record<string, unknown> | null;
        setCounts((c) => ({ participants: whole(d?.participants) ?? c.participants, universities: whole(d?.universities) ?? c.universities }));
      } catch { /* offline or not JSON: keep what is shown */ }
    };
    load();
    const id = window.setInterval(load, EVERY);
    document.addEventListener("visibilitychange", load);
    return () => { stop.abort(); window.clearInterval(id); document.removeEventListener("visibilitychange", load); };
  }, []);
  return { counts, ticked };
}

export default function LiveCounts() {
  const { counts, ticked } = useCounts();
  const cells: { k: string; v?: string; unit?: string }[] = [
    { k: "Prize pool", v: SHOW_PRIZES ? `${fest.prizePool}+` : undefined, unit: "BDT" },
    { k: "Participants", v: counts.participants?.toLocaleString("en-US") },
    { k: "Universities", v: counts.universities?.toLocaleString("en-US") },
  ];
  return (
    <div className="bf-tally">
      <dl className="bf-counts">
        {cells.map((c) => (
          <div key={c.k}>
            <dt>{c.k}</dt>
            <dd data-soon={!c.v}><span key={c.unit ? c.k : c.v} className={!c.unit && ticked ? "bf-tick" : undefined}>{c.v ?? "Coming soon"}</span>{c.v && c.unit && <small> {c.unit}</small>}</dd>
          </div>
        ))}
      </dl>
      {SHOW_PRIZES && <p className="bf-nb">NB: the prize pool may change with sponsorship response.</p>}
    </div>
  );
}
