import type { Metadata } from "next";
import EventsBrowser from "@/components/site/EventsBrowser";
import EventsShell from "@/components/site/EventsShell";
import ImportantDates from "@/components/site/ImportantDates";
import SiteShell from "@/components/site/SiteShell";
import { categories, events, fest, ogImage } from "@/lib/fest";

const title = `Events · ${fest.name} ${fest.year}`;
const description = `All ${events.length} events of the ${fest.edition}: format, team size, fee and places for each.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/events" },
  openGraph: { type: "website", siteName: `${fest.name} ${fest.year}`, title, description, url: "/events", images: [{ url: ogImage("home"), width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage("home")] },
};

export default function Events() {
  return (
    <SiteShell>
      <EventsShell>
        <div className="bf-ev bf-ev-wide">
          <h1 className="bf-h1">Events</h1>
          <span aria-hidden className="bf-rule" />
          <p className="bf-lead mt-6">{events.length} events in {categories.length} categories. Finals are on the KUET campus on {fest.dates}; two events run entirely online.</p>
          <EventsBrowser />
          <ImportantDates />
        </div>
      </EventsShell>
    </SiteShell>
  );
}
