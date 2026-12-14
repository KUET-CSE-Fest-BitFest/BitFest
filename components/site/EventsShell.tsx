"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { categories, categoryId } from "@/lib/fest";
import Drawer from "./Drawer";
import Icon from "./Icons";

/* The events section's frame: every event down the left beside the page (the panel that used to sit on
   the landing page). On phones and tablets it opens from an "All events" bar under the nav. */

function Tree({ slug }: { slug?: string }) {
  return (
    <div className="bf-tree">
      <a href="/events" className="bf-tree-all" aria-current={slug ? undefined : "page"}>All events</a>
      {categories.map((c) => (
        <section key={c.name} aria-label={c.name}>
          <a href={`/events#${categoryId(c.name)}`} className="bf-tree-cat">{c.name}</a>
          <ul>
            {c.events.map((e) => (
              <li key={e.slug}>
                <a href={`/events/${e.slug}`} aria-current={e.slug === slug ? "page" : undefined}>
                  {e.name}
                  <small>{e.day === "Online" ? "Online" : `Final ${e.day}`}</small>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export default function EventsShell({ slug, children }: { slug?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const side = useRef<HTMLElement>(null);
  // Bring the event you are on into view inside the panel.
  useEffect(() => {
    const el = side.current, cur = el?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!el || !cur) return;
    const n = el.getBoundingClientRect(), c = cur.getBoundingClientRect();
    if (c.bottom > n.bottom) el.scrollTop += c.top - n.top - n.height / 2;
  }, []);
  return (
    <div className="bf-events">
      <aside ref={side} className="bf-side" data-lenis-prevent>
        <nav aria-label="Events"><Tree slug={slug} /></nav>
      </aside>
      <div className="min-w-0">
        <div className="bf-allbar">
          <button type="button" aria-expanded={open} aria-controls="events-drawer" onClick={() => setOpen(true)}><Icon name="list" />All events</button>
        </div>
        {children}
      </div>
      <Drawer id="events-drawer" label="All events" side="left" open={open} onClose={() => setOpen(false)} closeAt={1024}>
        <nav aria-label="Events"><Tree slug={slug} /></nav>
      </Drawer>
    </div>
  );
}
