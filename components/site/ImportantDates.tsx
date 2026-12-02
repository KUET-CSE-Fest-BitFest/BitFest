"use client";

import { useEffect, useState } from "react";
import { events, importantDates, type ImportantDate } from "@/lib/fest";
import { Head } from "./SiteShell";

/* Important dates: the proposal's roadmap as a list. Each row says when, what, and (as links) which
   events it concerns. After load, dates that have passed fade and the next one is marked. */

const SHORT: Record<string, string> = { "ai-solutions": "AI-Driven Solutions", "it-case": "Tech Business Case", ctf: "Capture the Flag" };
const name = (slug: string) => SHORT[slug] ?? events.find((e) => e.slug === slug)!.name;

/** Which dates have passed and which comes next, in Bangladesh. */
export function useDates() {
  // Today in Bangladesh; unknown until the page runs in the browser, so the server's markup never differs.
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => { setToday(new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date())); }, []);
  const past = (d: ImportantDate) => Boolean(today && d.start && (d.end ?? d.start) < today);
  const next = today ? importantDates.find((d, i) => (d.start ? !past(d) : importantDates.slice(i + 1).some((x, k) => k === 0 && x.start && !past(x)))) : undefined;
  return { past, next };
}

/** The full list with each date's events, at the foot of /events. */
export default function ImportantDates() {
  const { past, next } = useDates();
  return (
    <section id="all-dates" aria-labelledby="dates-h" className="mt-20 scroll-mt-[140px]">
      <Head id="dates-h" title="Dates by event" sub="Online rounds in January, then two days of finals on the KUET campus." />
      <p className="bf-note mt-4">Dates before 5 February will be confirmed with the official announcement.</p>
      <div className="mt-10">
        <ol className="bf-road">
          {importantDates.map((d) => (
            <li key={d.title} className={d.final ? "bf-road-final bf-dark" : ""}>
              <span aria-hidden className="bf-mark" data-past={past(d)} data-gold={Boolean(d.final)} />
              <div className="bf-road-body">
                <div className="bf-road-when">
                  <b>{d.start && !d.end ? <time dateTime={d.start}>{d.when}</time> : d.when}</b>
                  <span>{d.day}</span>
                </div>
                <div className="bf-road-what">
                  <h3>{d.title}{next === d && <span className="bf-next">Next</span>}</h3>
                  {d.text && <p>{d.text}</p>}
                  {d.slugs && (
                    <p className="bf-tags">
                      {d.slugs.map((s) => <a key={s} href={`/events/${s}`} className="bf-inline">{name(s)}</a>)}
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
