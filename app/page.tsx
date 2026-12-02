import type { Metadata } from "next";
import HomePage from "@/components/site/HomePage";
import { CONTEST_PAGES_LIVE, events, festDescription, ogImage } from "@/lib/fest";

const SITE = "https://csefest.kuet.ac.bd";
const kuet = {
  "@type": "Place",
  name: "Khulna University of Engineering & Technology (KUET)",
  address: { "@type": "PostalAddress", addressLocality: "Khulna", postalCode: "9203", addressCountry: "BD" },
};
const organizer = { "@type": "Organization", name: "Department of CSE, KUET", url: SITE };

// Structured data so search engines can show the fest (and each contest) as events.
const festJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "BitFest 4.0 · 4th KUET CSE Innovation Festival 2027",
  description:
    "14 competitions in 9 categories: artificial intelligence, innovation, programming, research, cybersecurity, entrepreneurship, robotics, AI and ICT olympiads and esports gaming, at KUET, Khulna.",
  startDate: "2027-02-05",
  endDate: "2027-02-06",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: kuet,
  image: [ogImage("home")],
  url: SITE,
  organizer,
  subEvent: events.map((e) => ({
    "@type": "Event",
    name: e.name,
    description: e.line,
    // The two online-only AI competitions: entries due 25 January, winners at the closing ceremony.
    startDate: e.day === "Online" ? "2027-01-25" : e.day.startsWith("5 ") ? "2027-02-05" : "2027-02-06",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: e.day === "Online" ? "https://schema.org/OnlineEventAttendanceMode" : "https://schema.org/OfflineEventAttendanceMode",
    location: e.day === "Online" ? { "@type": "VirtualLocation", url: CONTEST_PAGES_LIVE ? `${SITE}/events/${e.slug}` : SITE } : kuet,
    image: [ogImage(e.slug)],
    url: CONTEST_PAGES_LIVE ? `${SITE}/events/${e.slug}` : SITE,
    organizer,
  })),
};

export const metadata: Metadata = {
  title: "BitFest 4.0 · 4th KUET CSE Innovation Festival 2027",
  description: festDescription,
  alternates: { canonical: "/" },
};

// The landing page (components/site). Backups, kept out of search results: /classic, /redesign,
// /redesign/centre and /r4.
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(festJsonLd) }} />
      <HomePage />
    </>
  );
}
