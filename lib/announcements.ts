// The festival's announcements, newest first; a pinned one leads. `date` is the day it was published (ISO).
// Add one here and it appears on the home page (the first three) and on /announcements.
export type Announcement = { slug: string; date: string; title: string; text: string; link?: { href: string; label: string }; pinned?: boolean };

const all: Announcement[] = [
  { slug: "registration-opens-soon", date: "2026-12-02", title: "Registration opens soon", text: "The opening date will be announced here. Registration closes on 19 January 2027.", link: { href: "/events", label: "Choose your event" }, pinned: true },
  { slug: "events", date: "2026-12-02", title: "Event details are online", text: "Team sizes, fees and places for every event are online. Rulebooks: coming soon.", link: { href: "/events", label: "See all events" } },
  { slug: "dates", date: "2026-12-02", title: "BitFest 4.0 is on 5⁠–⁠6 February 2027", text: "Online rounds run from 20 to 29 January, then two days of finals at KUET, Khulna.", link: { href: "/events#all-dates", label: "Dates by event" } },
];

export const announcements = [...all].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || b.date.localeCompare(a.date));

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const longDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};
