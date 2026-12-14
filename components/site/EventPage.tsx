import { evaluation, feeLines, teamLine, whoCanEnter } from "@/lib/eventDetails";
import { hasRulebook, registerCta, type EventPage as Page } from "@/lib/eventPages";
import { categories, categoryId, eventSponsor, fest, money, PRIZES_ANNOUNCED, SHOW_PRIZES, type FestEvent } from "@/lib/fest";
import ClubMark from "./ClubMark";
import EventsShell from "./EventsShell";
import Icon, { type IconName } from "./Icons";
import SiteShell from "./SiteShell";

/* A contest page, each thing said once: its category, its name and, faded, the other events of that category;
   one sentence on what you do; six facts; the dates; what is judged; and one closing call. Longer answers
   are on the questions page. */

const PLACES = ["Champion", "1st runner-up", "2nd runner-up"];

export default function EventPage({ e, page }: { e: FestEvent; page: Page }) {
  const cta = registerCta(page.registerHref);
  const live = cta.href !== "#timeline";
  const rulebook = hasRulebook(page.rulebookHref);
  const online = e.day === "Online";
  const team = teamLine(e);
  const fee = feeLines(e);
  const ev = evaluation[e.slug];
  const category = categories.find((c) => c.events.includes(e))!;
  const others = category.events.filter((x) => x !== e);
  const prize = page.prizes.places;
  const facts: { icon: IconName; k: string; v: string[]; d?: string }[] = [
    { icon: "calendar", k: online ? "Entries due" : "Final", v: [online ? "25 Jan 2027" : `${e.day} 2027`], d: online ? "Online" : fest.venue },
    { icon: "user", k: "Who can enter", v: [whoCanEnter(e).short] },
    { icon: "users", k: "Team", v: [team.v], d: team.d },
    { icon: "cash", k: "Fee", v: fee.filter((f) => !f.startsWith("Paid")), d: fee.find((f) => f.startsWith("Paid")) },
    { icon: "ticket", k: "Places", v: [e.onsite === "Open" ? "No limit" : e.onsite] },
    { icon: "medal", k: "Prize money", v: !SHOW_PRIZES ? ["Coming soon"] : prize && PRIZES_ANNOUNCED ? prize.map((p, i) => `${PLACES[i]}: ${p},000 BDT`) : [`${money(e.pool)} BDT in total`] },
  ];
  const soon = !live && !rulebook ? "Registration and rulebook" : !live ? "Registration" : !rulebook ? "Rulebook" : "";
  // The day to remember: the final, or the day entries are due.
  const key = page.timeline.findIndex((t) => t.when === (online ? "25 Jan" : e.day));
  return (
    <SiteShell>
      <EventsShell slug={e.slug}>
        <article className="bf-ev">
          <a href={`/events#${categoryId(category.name)}`} className="bf-ev-cat">{category.name}</a>
          <h1 className="bf-h1">{e.name}</h1>
          {others.length > 0 && (
            <nav aria-label={`Other ${category.name} events`}>
              <ul className="bf-ev-others">
                {others.map((x) => <li key={x.slug}><a href={`/events/${x.slug}`}>{x.label}<Icon name="next" size={18} /></a></li>)}
              </ul>
            </nav>
          )}
          <span aria-hidden className="bf-rule" />
          <div className="mt-5 flex flex-wrap gap-3">
            <ClubMark e={e} size="md" />
            {eventSponsor[e.slug] && <span className="bf-club" data-size="md" data-text><span>Sponsored by <b>{eventSponsor[e.slug]}</b></span></span>}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="bf-ev-banner" src={`/banners/${e.slug}-md.webp`} srcSet={`/banners/${e.slug}-md.webp 960w, /banners/${e.slug}.webp 1600w`} sizes="(min-width: 1024px) 900px, 100vw" width={1600} height={900} alt="" />
          <p className="bf-ev-brief">{page.brief}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
            {live && <a href={cta.href} className="bf-btn">{cta.label}</a>}
            {rulebook && <a href={page.rulebookHref} className="bf-btn bf-btn-line">Read the rulebook</a>}
            {soon && <span className="bf-soon">{soon}: coming soon</span>}
          </div>

          <section aria-label="Key facts" className="mt-10">
            <dl className="bf-keys">
              {facts.map((f) => (
                <div key={f.k}>
                  <dt><Icon name={f.icon} size={20} />{f.k}</dt>
                  <dd>{f.v.map((v) => {
                    // "Final: BDT 2,500 / team": the part before the colon is a small label.
                    const [label, value] = v.includes(": ") ? v.split(": ") : [null, v];
                    return <span key={v}>{label && <i>{label}</i>}{value}</span>;
                  })}{f.d && <small>{f.d}</small>}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="timeline" aria-labelledby="steps-h" className="bf-ev-sec scroll-mt-[140px]">
            <h2 id="steps-h" className="bf-h3">Key dates</h2>
            <ol className="bf-steps">
              {page.timeline.map((t, i) => (
                <li key={t.t}>
                  <span aria-hidden className="bf-mark" data-gold={i === key || undefined} />
                  <div><b>{t.when}</b><h3>{t.t}</h3>{t.d && <p>{t.d}</p>}</div>
                </li>
              ))}
            </ol>
          </section>

          {ev && (
            <section aria-labelledby="judge-h" className="bf-ev-sec">
              <h2 id="judge-h" className="bf-h3">{/ranked/i.test(ev.method) ? "Ranked on" : /decided/i.test(ev.method) ? "Decided by" : "Judged on"}</h2>
              <ul className="bf-tags">{ev.criteria.map((c) => <li key={c}>{c}</li>)}</ul>
            </section>
          )}

          <section aria-labelledby="call-h" className="bf-panel bf-dark bf-ev-sec">
            <h2 id="call-h" className="bf-h2">{live ? "Registration is open" : "Registration opens soon"}</h2>
            <p className="bf-lead mt-3">Closes on 19 January 2027.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
              {live ? <a href={cta.href} className="bf-btn">{cta.label}</a> : <a href={fest.facebook} target="_blank" rel="noreferrer" className="bf-btn">Follow on Facebook</a>}
              <a href={`/faq#${e.slug}`} className="bf-link">Questions and answers</a>
              {!online && <a href="/about#reach" className="bf-link">How to reach KUET</a>}
            </div>
          </section>
        </article>
      </EventsShell>
    </SiteShell>
  );
}
