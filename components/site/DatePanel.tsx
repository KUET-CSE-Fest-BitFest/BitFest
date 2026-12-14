"use client";

import { importantDates } from "@/lib/fest";
import { useDates } from "./ImportantDates";

/* Important dates in the first screen's ledger: the next two. The festival's own days are in the title above, so
   they show here only once nothing else is left. Phones list them; from 1024px each is a label over its date,
   like the counts beside it. The rest are on /events. */
export default function DatePanel() {
  const { past, next } = useDates();
  const coming = importantDates.filter((d) => !d.final && !past(d));
  const list = coming.length ? coming.slice(0, 2) : importantDates.filter((d) => d.final);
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
            <span className="bf-dp-what">{d.title}</span>
            {next === d && <span className="bf-next">Next</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}
