import { isOnline, type FestEvent } from "@/lib/fest";
import ClubMark from "./ClubMark";

/* Events as cards: the banner, the name, one line and who runs it. Used for a chosen category on the
   Events page. */
export default function EventCards({ events, heading: H = "h2" }: { events: FestEvent[]; heading?: "h2" | "h3" }) {
  return (
    <ul className="bf-evcards">
      {events.map((e) => (
        <li key={e.slug}>
          <a href={`/events/${e.slug}`} className="bf-card bf-evcard">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/banners/${e.slug}-md.webp`} width={960} height={540} alt="" loading="lazy" decoding="async" />
            <div className="bf-card-body">
              <H>{e.name}</H>
              <p>{e.line}.</p>
              <ClubMark e={e} plain extra={isOnline(e) ? "Online" : `Final ${e.day}`} />
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}
