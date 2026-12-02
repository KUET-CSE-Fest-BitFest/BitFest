"use client";

import { importantDates } from "@/lib/fest";
import { useDates } from "./ImportantDates";

/* Important dates beside the festival's name: the next two, then the festival itself. The rest are on
   /events, under Dates by event. */
export default function DatePanel() {
  const { past, next } = useDates();
  const coming = importantDates.filter((d) => !d.final && !past(d));
  const list = [...coming.slice(0, 2), ...importantDates.filter((d) => d.final)];
  return (
    <section id="dates" aria-labelledby="dates-h" className="bf-dp">
      <div className="bf-dp-head">
        <h2 id="dates-h">Important dates</h2>
        <a href="/events#all-dates" className="bf-link">All dates</a>
      </div>
      <ul>
        {list.map((d) => (
          <li key={d.title} data-next={next === d} data-final={Boolean(d.final)}>
            <span className="bf-dp-when">{d.start && !d.end ? <time dateTime={d.start}>{d.day.slice(0, 3)}, {d.when}</time> : d.when}</span>
            <span>{d.title}{next === d && <span className="bf-next">Next</span>}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
