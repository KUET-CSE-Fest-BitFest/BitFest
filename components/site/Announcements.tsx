import { announcements, longDate } from "@/lib/announcements";
import { Head } from "./SiteShell";

/** The announcements as a list; `as` is the heading level each title takes. */
export function AnnouncementList({ limit, as: H = "h3" }: { limit?: number; as?: "h2" | "h3" }) {
  return (
    <ul className="bf-news">
      {announcements.slice(0, limit).map((a) => (
        <li key={a.slug} id={`news-${a.slug}`} className="bf-news-item">
          <p className="bf-news-meta"><time dateTime={a.date}>{longDate(a.date)}</time>{a.pinned && <span className="bf-next !ml-0">Pinned</span>}</p>
          <div>
            <H>{a.title}</H>
            <p>{a.text}</p>
            {a.link && <a href={a.link.href} className="bf-link">{a.link.label}</a>}
          </div>
        </li>
      ))}
    </ul>
  );
}

/** "Latest announcements" on the home page. */
export default function Announcements() {
  return (
    <section id="announcements" aria-labelledby="news-h" className="bf-sec">
      <div className="bf-wrap bf-faq">
        <div>
          <Head id="news-h" title="Latest announcements" />
          <a href="/announcements" className="bf-link mt-4">All announcements</a>
        </div>
        <div className="bf-news-home"><AnnouncementList limit={3} /></div>
      </div>
    </section>
  );
}
