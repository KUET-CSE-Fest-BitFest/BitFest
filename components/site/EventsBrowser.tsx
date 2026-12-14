"use client";

import { useEffect, useRef, useState } from "react";
import { categories, categoryId } from "@/lib/fest";
import EventCards from "./EventCards";
import EventsPath from "./EventsPath";

/* Every event as a path through the categories, or one category's events alone. The category comes from the
   address (/events#robotics): the side panel's category names and the contest pages link to it. */
export default function EventsBrowser() {
  const [id, setId] = useState("");
  const last = useRef("");
  const chosen = categories.find((c) => categoryId(c.name) === id);

  useEffect(() => {
    // Next.js changes the hash without a hashchange event, so it is also read after a click (as in SiteNav).
    const read = () => {
      const hash = decodeURIComponent(location.hash.slice(1));
      if (hash === last.current) return;
      last.current = hash;
      const known = categories.some((c) => categoryId(c.name) === hash);
      if (hash && !known) return; // another part of the page
      setId(hash);
    };
    read();
    const later = () => setTimeout(read, 0);
    addEventListener("hashchange", read);
    addEventListener("click", later);
    return () => { removeEventListener("hashchange", read); removeEventListener("click", later); };
  }, []);

  const showAll = () => {
    last.current = "";
    history.replaceState(history.state, "", location.pathname);
    setId("");
  };

  return (
    <div className="bf-browse">
      {/* Where every category link lands. */}
      {categories.map((c) => <span key={c.name} id={categoryId(c.name)} className="bf-cat-at" />)}
      {chosen ? (
        <section aria-labelledby="chosen-h" className="bf-chosen">
          <div className="bf-headrow">
            <h2 id="chosen-h" className="bf-h2">{chosen.name}</h2>
            <button type="button" className="bf-link" onClick={showAll}>All events</button>
          </div>
          <p className="bf-note mt-2" aria-live="polite">{chosen.events.length} {chosen.events.length === 1 ? "event" : "events"}</p>
          <EventCards events={chosen.events} heading="h3" />
        </section>
      ) : <EventsPath />}
    </div>
  );
}
